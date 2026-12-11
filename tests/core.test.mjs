import { test } from "node:test";
import assert from "node:assert/strict";
import { deflateSync } from "node:zlib";
import { countPdfPages, quote, transition, canTransition, pickupCode, normalizeCode, parseNewInvoice, parseInvoiceStatus, parsePayment, toHex, formatCkb } from "../lib/core.mjs";
import { makePdf } from "./make-pdf.mjs";

/** PDF whose page dictionaries live only inside a FlateDecode object stream. */
function makeObjStmPdf(n) {
  const inner = Array.from({ length: n }, (_, i) => `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] >>`).join("\n");
  const header = Array.from({ length: n }, (_, i) => `${3 + i} ${i * 60}`).join(" ") + "\n";
  const comp = deflateSync(Buffer.from(header + inner));
  const head = Buffer.from(`%PDF-1.5\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Count ${n} >>\nendobj\n9 0 obj\n<< /Type /ObjStm /N ${n} /First ${header.length} /Filter /FlateDecode /Length ${comp.length} >>\nstream\n`);
  return Buffer.concat([head, comp, Buffer.from("\nendstream\nendobj\n%%EOF\n")]);
}

test("counts pages in a plain multi-page PDF", () => { assert.equal(countPdfPages(makePdf(7)), 7); assert.equal(countPdfPages(makePdf(1)), 1); assert.equal(countPdfPages(makePdf(23)), 23); });
test("counts pages packed in a compressed object stream", () => { assert.equal(countPdfPages(makeObjStmPdf(5)), 5); });
test("page content mentioning /Type /Page is not counted", () => { assert.equal(countPdfPages(makePdf(3, { text: "/Type /Page /Type /Page" })), 3); });
test("rejects non-PDF and encrypted PDF", () => {
  assert.throws(() => countPdfPages(Buffer.from("hello")), /not a PDF/);
  assert.throws(() => countPdfPages(Buffer.concat([makePdf(2), Buffer.from("/Encrypt 9 0 R")])), /encrypted/);
});
test("pricing: 7 pages B/W x2 + service = Rp7,500 = 0.75 testnet CKB", () => {
  const q = quote({ pages: 7, copies: 2, color: false });
  assert.equal(q.printIdr, 7000); assert.equal(q.totalIdr, 7500); assert.equal(q.ckb, "0.75"); assert.equal(q.shannons, "75000000");
});
test("pricing: colour, bounds, exact shannons", () => {
  assert.equal(quote({ pages: 10, copies: 1, color: true }).totalIdr, 10500);
  assert.equal(quote({ pages: 1 }).shannons, "10000000"); // Rp1,000 at declared Rp10,000/CKB
  assert.throws(() => quote({ pages: 0 })); assert.throws(() => quote({ pages: 5, copies: 21 }));
  assert.equal(formatCkb(101000000n), "1.01");
});
test("order transitions: forward only, no skipping", () => {
  const o = { status: "awaiting_payment", history: [] };
  assert.equal(canTransition("awaiting_payment", "ready"), false);
  transition(o, "queued"); transition(o, "printing"); transition(o, "ready"); transition(o, "completed");
  assert.equal(o.history.length, 4);
  assert.throws(() => transition(o, "queued"), /invalid transition/);
});
test("pickup codes: format, alphabet, uniqueness, normalisation", () => {
  const codes = new Set(Array.from({ length: 500 }, () => pickupCode()));
  assert.equal(codes.size, 500);
  for (const c of codes) assert.match(c, /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
  assert.equal(normalizeCode(" abcd-2345 "), "ABCD2345");
});
test("Fiber RPC fixtures (shapes from the verified testnet spike)", () => {
  const inv = parseNewInvoice({ invoice_address: "fibt1000000001pc5av2example", invoice: { data: { payment_hash: "0x655386cc1dee14863d86b24914667eea727cd0a6c19f11deef2b8c8df0da2bf5" } } });
  assert.equal(inv.paymentHash.startsWith("0x6553"), true);
  assert.equal(parseInvoiceStatus({ status: "Paid" }), "Paid");
  assert.deepEqual(parsePayment({ status: "Success", fee: "0x0", payment_hash: "0xabc" }), { status: "Success", feeShannons: "0", paymentHash: "0xabc" });
  assert.throws(() => parseNewInvoice({}));
  assert.equal(toHex(100000000n), "0x5f5e100"); // 1 CKB, matches spike
});
