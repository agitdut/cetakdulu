"use strict";
// CetakDulu HOSTED SIMULATION.
//
// This file is the entire "backend" of the public GitHub Pages interface.
// There is no server and no Fiber node here: PDFs are counted in the
// visitor's own browser and never uploaded, orders live in localStorage,
// and every invoice is labelled SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE.
//
// The real product is ../server.mjs + self-run Fiber fnn testnet nodes,
// where an order becomes paid only when the merchant node's get_invoice
// returns Paid. That flow is shown in the demo video and evidenced in
// ../evidence/. Pricing and page-counting logic below mirror ../lib/core.mjs.

const PRICING = { bwIdrPerPage: 500, colorIdrPerPage: 1000, serviceFeeIdr: 500, demoIdrPerCkb: 10000 };
const uploads = new Map();      // uploadId -> {pages, filename, blob}
const orderFiles = new Map();   // orderId -> Blob (tab memory only)
let db = { seq: 0, orders: [] };
try { db = JSON.parse(localStorage.getItem("cd-sim-db")) || db; } catch {}
const save = () => localStorage.setItem("cd-sim-db", JSON.stringify(db));
const uid = () => [...crypto.getRandomValues(new Uint8Array(4))].map(b => b.toString(16).padStart(2, "0")).join("");

function formatCkb(shannons) {
  const s = BigInt(shannons), whole = s / 100000000n;
  const frac = (s % 100000000n).toString().padStart(8, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : `${whole}`;
}
function quote({ pages, copies = 1, color = false }) {
  if (!Number.isInteger(pages) || pages < 1 || pages > 2000) throw new Error("invalid pages");
  if (!Number.isInteger(copies) || copies < 1 || copies > 20) throw new Error("invalid copies (1-20)");
  const perPageIdr = color ? PRICING.colorIdrPerPage : PRICING.bwIdrPerPage;
  const printIdr = pages * copies * perPageIdr, totalIdr = printIdr + PRICING.serviceFeeIdr;
  const shannons = (BigInt(totalIdr) * 100000000n) / BigInt(PRICING.demoIdrPerCkb);
  return { pages, copies, color: !!color, perPageIdr, printIdr, serviceFeeIdr: PRICING.serviceFeeIdr,
    totalIdr, demoIdrPerCkb: PRICING.demoIdrPerCkb, shannons: shannons.toString(), ckb: formatCkb(shannons) };
}
const TRANSITIONS = { awaiting_payment: ["queued", "expired"], queued: ["printing"], printing: ["ready"], ready: ["completed"], completed: [], expired: [] };
function transition(o, to) {
  if (!(TRANSITIONS[o.status] || []).includes(to)) throw new Error(`invalid transition ${o.status} -> ${to}`);
  o.status = to; o.history = [...(o.history || []), { status: to, at: new Date().toISOString() }]; return o;
}
function pickupCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const s = [...crypto.getRandomValues(new Uint8Array(8))].map(b => A[b % A.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}
const normalizeCode = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

// Browser port of countPdfPages in ../lib/core.mjs (plain objects plus
// FlateDecode object streams via DecompressionStream where available).
async function countPdfPages(buf) {
  const latin = new TextDecoder("iso-8859-1").decode(buf);
  if (buf.byteLength < 8 || !latin.slice(0, 1024).includes("%PDF-")) throw new Error("not a PDF file");
  if (/\/Encrypt\b/.test(latin)) throw new Error("encrypted / password-protected PDF");
  const texts = [latin.replace(/stream\r?\n[\s\S]*?endstream/g, "stream endstream")];
  if (typeof DecompressionStream !== "undefined") {
    const streamRe = /<<([\s\S]*?)>>\s*stream\r?\n/g; let m;
    while ((m = streamRe.exec(latin))) {
      if (!/\/ObjStm\b/.test(m[1]) || !/FlateDecode/.test(m[1])) continue;
      const start = m.index + m[0].length, lenM = m[1].match(/\/Length\s+(\d+)/);
      let end = lenM ? start + Number(lenM[1]) : latin.indexOf("endstream", start);
      if (end <= start || end > buf.byteLength) end = latin.indexOf("endstream", start);
      if (end <= start) continue;
      try {
        const ds = new Blob([buf.slice(start, end)]).stream().pipeThrough(new DecompressionStream("deflate"));
        texts.push(new TextDecoder("iso-8859-1").decode(await new Response(ds).arrayBuffer()));
      } catch { /* skip bad stream */ }
    }
  }
  const all = texts.join("\n");
  const n = (all.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  if (n > 0) return n;
  let best = 0;
  for (const d of all.matchAll(/<<[^>]*\/Type\s*\/Pages[^>]*>>/g)) {
    const c = d[0].match(/\/Count\s+(\d+)/); if (c) best = Math.max(best, Number(c[1]));
  }
  if (best > 0) return best;
  throw new Error("could not read page tree (corrupt or unsupported PDF)");
}

window.samplePdf = function (n = 7) {
  const objs = [], kids = Array.from({ length: n }, (_, i) => `${3 + i * 2} 0 R`).join(" ");
  objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objs[2] = `<< /Type /Pages /Kids [${kids}] /Count ${n} >>`;
  for (let i = 0; i < n; i++) {
    const c = `BT /F1 18 Tf 72 720 Td (Laporan praktikum - page ${i + 1} of ${n}) Tj ET`;
    objs[3 + i * 2] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${4 + i * 2} 0 R /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> >>`;
    objs[4 + i * 2] = `<< /Length ${c.length} >>\nstream\n${c}\nendstream`;
  }
  let out = "%PDF-1.4\n"; const offs = [];
  objs.forEach((b, i) => { if (!b) return; offs[i] = out.length; out += `${i} 0 obj\n${b}\nendobj\n`; });
  const xref = out.length, count = objs.length;
  out += `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let i = 1; i < count; i++) out += `${String(offs[i] || 0).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([out], { type: "application/pdf" });
};
window.simFile = id => orderFiles.get(id) || null;

window.simApi = async function (path, opts = {}) {
  const body = () => JSON.parse(opts.body || "{}");
  if (path === "/api/config") return { pricing: PRICING, simulation: true, fiber: { mode: "simulation", online: false }, maxUploadMb: 20, invoiceExpirySeconds: 900 };
  if (path === "/api/fiber") return { mode: "simulation", online: false };
  if (path === "/api/quote") {
    const f = opts.body.get("file");
    if (!f || !f.size) throw new Error("no file chosen");
    if (f.size > 20 * 1024 * 1024) throw new Error("file too large (max 20 MB)");
    const pages = await countPdfPages(await f.arrayBuffer());
    const uploadId = uid() + uid();
    uploads.set(uploadId, { pages, filename: (f.name || "document.pdf").slice(0, 120), blob: f });
    return { uploadId, filename: uploads.get(uploadId).filename, pages, sizeBytes: f.size };
  }
  if (path === "/api/orders" && opts.method === "POST") {
    const { uploadId, color, copies, nickname } = body();
    const up = uploads.get(uploadId);
    if (!up) throw new Error("upload expired — please choose the PDF again");
    const name = String(nickname || "").trim().slice(0, 40);
    if (!name) throw new Error("a pickup name is required");
    const q = quote({ pages: up.pages, copies: Number(copies) || 1, color: !!color });
    const o = { id: uid(), createdAt: new Date().toISOString(), nickname: name, filename: up.filename, ...q,
      status: "awaiting_payment", history: [{ status: "awaiting_payment", at: new Date().toISOString() }],
      queueNumber: null, pickupCode: null, paymentMode: "simulation",
      invoiceStatus: "Simulated", paymentHash: null,
      expiresAt: new Date(Date.now() + 900e3).toISOString() };
    o.invoiceAddress = "SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE-" + o.id;
    orderFiles.set(o.id, up.blob); uploads.delete(uploadId);
    db.orders.push(o); save();
    return { order: o, customerToken: "local-simulation", qr: null };
  }
  let m = path.match(/^\/api\/orders\/([\w-]+)(\/demo-pay)?$/);
  if (m) {
    const o = db.orders.find(x => x.id === m[1]);
    if (!o) throw new Error("order not found");
    if (m[2]) {
      if (o.status !== "awaiting_payment") throw new Error(`order is ${o.status}`);
      o.queueNumber = ++db.seq; o.pickupCode = pickupCode(); o.paidAt = new Date().toISOString();
      o.invoiceStatus = "SimulatedPaid"; transition(o, "queued"); save();
      return { order: o, note: "SIMULATED payment — no Fiber node was involved." };
    }
    return { order: o, qr: null };
  }
  if (path === "/api/merchant/orders") {
    const paid = db.orders.filter(o => o.paidAt);
    return { orders: [...db.orders].reverse().map(o => ({ ...o, pickupCode: undefined, hasPickupCode: !!o.pickupCode })),
      summary: { paidOrders: paid.length, pagesPrinted: paid.reduce((s, o) => s + o.pages * o.copies, 0),
        testnetCkbReceived: "0", simulatedOrders: paid.length },
      fiber: { mode: "simulation", online: false } };
  }
  m = path.match(/^\/api\/merchant\/orders\/([\w-]+)\/(status|verify)$/);
  if (m) {
    const o = db.orders.find(x => x.id === m[1]);
    if (!o) throw new Error("order not found");
    if (m[2] === "verify") return { ok: !!o.pickupCode && normalizeCode(body().code) === normalizeCode(o.pickupCode) };
    transition(o, body().status);
    if (o.status === "completed") { orderFiles.delete(o.id); o.fileDeletedAt = new Date().toISOString(); }
    save(); return { order: { ...o, pickupCode: undefined } };
  }
  throw new Error("not found: " + path);
};
