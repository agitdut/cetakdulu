// CetakDulu core logic — pure, testable, no I/O.
import { inflateSync } from "node:zlib";
import { randomBytes } from "node:crypto";

export const PRICING = {
  // Historical benchmark, NOT a 2026 local survey: Printbox at Universitas
  // Brawijaya, reported 5 Jun 2023 (Rp500 B/W, Rp1,000 colour, Rp500 service).
  bwIdrPerPage: 500,
  colorIdrPerPage: 1000,
  serviceFeeIdr: 500,
  // Arbitrary, declared demo conversion. This is NOT a market exchange rate.
  demoIdrPerCkb: 10000,
  shannonsPerCkb: 100_000_000n,
};

export function quote({ pages, copies = 1, color = false }) {
  if (!Number.isInteger(pages) || pages < 1 || pages > 2000) throw new Error("invalid pages");
  if (!Number.isInteger(copies) || copies < 1 || copies > 20) throw new Error("invalid copies");
  const perPageIdr = color ? PRICING.colorIdrPerPage : PRICING.bwIdrPerPage;
  const printIdr = pages * copies * perPageIdr;
  const totalIdr = printIdr + PRICING.serviceFeeIdr;
  // Exact integer shannons: totalIdr / demoIdrPerCkb * 1e8. Prices are all
  // multiples of Rp500, so this never loses precision at the declared rate.
  const shannons = (BigInt(totalIdr) * PRICING.shannonsPerCkb) / BigInt(PRICING.demoIdrPerCkb);
  return {
    pages, copies, color: !!color, perPageIdr, printIdr,
    serviceFeeIdr: PRICING.serviceFeeIdr, totalIdr,
    demoIdrPerCkb: PRICING.demoIdrPerCkb,
    shannons: shannons.toString(),
    ckb: formatCkb(shannons),
  };
}

export function formatCkb(shannons) {
  const s = BigInt(shannons);
  const whole = s / PRICING.shannonsPerCkb;
  const frac = (s % PRICING.shannonsPerCkb).toString().padStart(8, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : `${whole}`;
}

// Order lifecycle. `queued` is reached ONLY when our own merchant node reports
// the invoice Paid (or, in explicitly-enabled simulation mode, a clearly
// labelled simulated payment). Merchant moves queued -> printing -> ready ->
// completed; no skipping, no going back.
export const TRANSITIONS = {
  awaiting_payment: ["queued", "expired"],
  queued: ["printing"],
  printing: ["ready"],
  ready: ["completed"],
  completed: [],
  expired: [],
};
export function canTransition(from, to) {
  return (TRANSITIONS[from] || []).includes(to);
}
export function transition(order, to, now = new Date().toISOString()) {
  if (!canTransition(order.status, to)) throw new Error(`invalid transition ${order.status} -> ${to}`);
  order.status = to;
  order.history = [...(order.history || []), { status: to, at: now }];
  return order;
}

const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O/1/I/L
export function pickupCode(bytes = randomBytes(8)) {
  // 8 chars from a 31-char alphabet via rejection-free modulo on CSPRNG bytes
  // (tiny modulo bias is irrelevant for a short-lived pickup code; entropy ~39 bits).
  const s = [...bytes].slice(0, 8).map((b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}
export function normalizeCode(s) {
  return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Count pages in a real PDF buffer, server-side.
 * Strategy: collect every object body we can see — plain objects plus objects
 * packed inside FlateDecode object streams (/ObjStm), which is how modern
 * producers (Word, Chrome, LaTeX with compression) store the page tree —
 * then count `/Type /Page` dictionaries (excluding `/Pages`). Falls back to
 * the largest `/Count` in a `/Type /Pages` node. Rejects non-PDFs and
 * encrypted PDFs with a typed error.
 */
export function countPdfPages(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 8 || !buf.subarray(0, 1024).includes(Buffer.from("%PDF-")))
    throw Object.assign(new Error("not a PDF file"), { code: "NOT_PDF" });
  const latin = buf.toString("latin1");
  if (/\/Encrypt\b/.test(latin))
    throw Object.assign(new Error("encrypted / password-protected PDF"), { code: "ENCRYPTED" });

  // Base text with stream payloads removed, so "/Type /Page" drawn as page
  // content can never be counted as a page dictionary.
  const texts = [latin.replace(/stream\r?\n[\s\S]*?endstream/g, "stream endstream")];
  // Decompress every FlateDecode stream; keep those that look like object
  // streams or contain dictionaries (content streams are harmless noise:
  // page dictionaries never live inside a page content stream, and we only
  // add streams whose dictionary says /ObjStm, plus untyped ones as fallback
  // is deliberately NOT done to avoid counting "/Type /Page" drawn as text).
  const streamRe = /<<([\s\S]*?)>>\s*stream\r?\n/g;
  let m;
  while ((m = streamRe.exec(latin))) {
    const dict = m[1];
    if (!/\/ObjStm\b/.test(dict) || !/FlateDecode/.test(dict)) continue;
    const start = m.index + m[0].length;
    const lenM = dict.match(/\/Length\s+(\d+)/);
    let end = lenM ? start + Number(lenM[1]) : latin.indexOf("endstream", start);
    if (end <= start || end > buf.length) end = latin.indexOf("endstream", start);
    if (end <= start) continue;
    try { texts.push(inflateSync(buf.subarray(start, end)).toString("latin1")); } catch { /* skip bad stream */ }
  }
  const all = texts.join("\n");
  const pageObjects = (all.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  if (pageObjects > 0) return pageObjects;
  // Fallback: page-tree /Count (root node has the largest count).
  let best = 0;
  for (const d of all.matchAll(/<<[^>]*\/Type\s*\/Pages[^>]*>>/g)) {
    const c = d[0].match(/\/Count\s+(\d+)/);
    if (c) best = Math.max(best, Number(c[1]));
  }
  if (best > 0) return best;
  throw Object.assign(new Error("could not read page tree (corrupt or unsupported PDF)"), { code: "UNREADABLE" });
}

// ---- Fiber JSON-RPC response parsing (fixtures in tests) ----
export function parseNewInvoice(result) {
  const addr = result?.invoice_address;
  const hash = result?.invoice?.data?.payment_hash;
  if (!addr || !hash) throw new Error("unexpected new_invoice response");
  return { invoiceAddress: addr, paymentHash: hash };
}
export function parseInvoiceStatus(result) {
  const s = result?.status;
  if (typeof s !== "string") throw new Error("unexpected get_invoice response");
  return s; // "Open" | "Paid" | "Expired" | ...
}
export function parsePayment(result) {
  return { status: result?.status || "Unknown", feeShannons: result?.fee ? BigInt(result.fee).toString() : null, paymentHash: result?.payment_hash || null };
}
export const toHex = (n) => "0x" + BigInt(n).toString(16);
