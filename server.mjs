// CetakDulu backend — thin Node.js server, no framework.
// Browser -> this API -> Fiber fnn JSON-RPC on localhost. The fnn RPC ports
// are NEVER exposed to the browser. An order is paid only when our own
// merchant node reports get_invoice status "Paid".
import http from "node:http";
import { readFile, writeFile, mkdir, rename, unlink, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { randomUUID, randomBytes, timingSafeEqual } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { PRICING, quote, countPdfPages, transition, pickupCode, normalizeCode, parseNewInvoice, parseInvoiceStatus, parsePayment, toHex, formatCkb } from "./lib/core.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const MERCHANT_RPC = process.env.FIBER_MERCHANT_RPC || "http://127.0.0.1:18227/";
const PAYER_RPC = process.env.FIBER_PAYER_RPC || "http://127.0.0.1:18237/";
const MERCHANT_PIN = process.env.CETAKDULU_MERCHANT_PIN || "demo1234";
// Simulation is OFF unless explicitly enabled. It never turns on by itself
// when the node is offline — offline means offline.
const SIMULATION = process.env.CETAKDULU_SIMULATION === "1";
const MAX_UPLOAD = 20 * 1024 * 1024;
const DATA = process.env.CETAKDULU_DATA || path.join(ROOT, "data");
const ORDERS_FILE = path.join(DATA, "orders.json");

await mkdir(path.join(DATA, "uploads"), { recursive: true });
await mkdir(path.join(DATA, "tmp"), { recursive: true });
let db = { seq: 0, orders: [] };
if (existsSync(ORDERS_FILE)) { try { db = JSON.parse(await readFile(ORDERS_FILE, "utf8")); } catch { /* start clean */ } }
const tmpUploads = new Map(); // uploadId -> {pages, filename, file, at}
let saveChain = Promise.resolve();
function save() {
  saveChain = saveChain.then(async () => {
    const t = ORDERS_FILE + ".tmp";
    await writeFile(t, JSON.stringify(db, null, 2));
    await rename(t, ORDERS_FILE);
  });
  return saveChain;
}

async function rpc(url, method, params = [], timeoutMs = 8000) {
  const r = await fetch(url, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const j = await r.json();
  if (j.error) throw new Error(`${method}: ${j.error.message || JSON.stringify(j.error)}`);
  return j.result;
}

let fiberCache = { at: 0, value: null };
async function fiberStatus() {
  if (Date.now() - fiberCache.at < 3000 && fiberCache.value) return fiberCache.value;
  let value;
  if (SIMULATION) value = { mode: "simulation", online: false };
  else {
    try {
      const info = await rpc(MERCHANT_RPC, "node_info", [], 3000);
      let channel = null;
      try {
        const { channels } = await rpc(MERCHANT_RPC, "list_channels", [{}], 3000);
        const c = (channels || []).find((x) => x.state?.state_name === "ChannelReady");
        if (c) channel = { id: c.channel_id, state: "ChannelReady", localBalanceCkb: formatCkb(BigInt(c.local_balance || "0x0")) };
      } catch {}
      let payerOnline = false;
      try { await rpc(PAYER_RPC, "node_info", [], 3000); payerOnline = true; } catch {}
      value = { mode: "fiber-testnet", online: true, version: info.version, payerOnline, channel };
    } catch { value = { mode: "fiber-testnet", online: false }; }
  }
  fiberCache = { at: Date.now(), value };
  return value;
}

function publicOrder(o) {
  const { customerToken, file, ...rest } = o;
  return rest;
}
async function refreshPayment(o) {
  if (o.status !== "awaiting_payment" || o.paymentMode !== "fiber-testnet") return o;
  try {
    const status = parseInvoiceStatus(await rpc(MERCHANT_RPC, "get_invoice", [{ payment_hash: o.paymentHash }], 5000));
    o.invoiceStatus = status;
    if (status === "Paid") {
      o.queueNumber = ++db.seq;
      o.pickupCode = pickupCode();
      o.paidAt = new Date().toISOString();
      transition(o, "queued");
      await save();
    } else if (["Expired", "Cancelled", "Canceled"].includes(status)) { transition(o, "expired"); await save(); }
  } catch { o.invoiceStatus = o.invoiceStatus || "unknown (node unreachable)"; }
  return o;
}

// --- tiny multipart parser (one file field is all we accept) ---
function parseMultipart(buf, contentType) {
  const boundary = /boundary=(.+)$/.exec(contentType || "")?.[1]?.replace(/^"|"$/g, "");
  if (!boundary) throw new Error("expected multipart form");
  const sep = Buffer.from("--" + boundary);
  const parts = [];
  let i = buf.indexOf(sep);
  while (i !== -1) {
    const start = i + sep.length;
    if (buf.subarray(start, start + 2).toString() === "--") break;
    const next = buf.indexOf(sep, start);
    if (next === -1) break;
    let part = buf.subarray(start, next);
    if (part.subarray(0, 2).toString() === "\r\n") part = part.subarray(2);
    if (part.subarray(-2).toString() === "\r\n") part = part.subarray(0, -2);
    const split = part.indexOf("\r\n\r\n");
    if (split !== -1) parts.push({ headers: part.subarray(0, split).toString(), body: part.subarray(split + 4) });
    i = next;
  }
  return parts;
}

const json = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
async function body(req, limit = MAX_UPLOAD + 65536) {
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > limit) throw Object.assign(new Error("file too large (max 20 MB)"), { code: 413 }); chunks.push(c); }
  return Buffer.concat(chunks);
}
function pinOk(req) {
  const given = Buffer.from(String(req.headers["x-merchant-pin"] || ""));
  const want = Buffer.from(MERCHANT_PIN);
  return given.length === want.length && timingSafeEqual(given, want);
}

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const p = url.pathname;
  try {
    if (p === "/api/config") return json(res, 200, { pricing: { ...PRICING, shannonsPerCkb: undefined }, simulation: SIMULATION, fiber: await fiberStatus(), maxUploadMb: 20, invoiceExpirySeconds: 900 });
    if (p === "/api/fiber") return json(res, 200, await fiberStatus());

    if (p === "/api/quote" && req.method === "POST") {
      const parts = parseMultipart(await body(req), req.headers["content-type"]);
      const f = parts.find((x) => /name="file"/.test(x.headers));
      if (!f || !f.body.length) return json(res, 400, { error: "no file uploaded" });
      if (f.body.length > MAX_UPLOAD) return json(res, 413, { error: "file too large (max 20 MB)" });
      const filename = (f.headers.match(/filename="([^"]*)"/)?.[1] || "document.pdf").slice(0, 120);
      let pages;
      try { pages = countPdfPages(f.body); }
      catch (e) { return json(res, 422, { error: e.message, code: e.code }); }
      const uploadId = randomUUID();
      const file = path.join(DATA, "tmp", uploadId + ".pdf");
      await writeFile(file, f.body);
      tmpUploads.set(uploadId, { pages, filename, file, at: Date.now() });
      // Opportunistic cleanup of abandoned temp uploads (>1 h).
      for (const [id, u] of tmpUploads) if (Date.now() - u.at > 3600e3) { tmpUploads.delete(id); unlink(u.file).catch(() => {}); }
      return json(res, 200, { uploadId, filename, pages, sizeBytes: f.body.length });
    }

    if (p === "/api/orders" && req.method === "POST") {
      const { uploadId, color, copies, nickname } = JSON.parse((await body(req, 65536)).toString() || "{}");
      const up = tmpUploads.get(uploadId);
      if (!up) return json(res, 400, { error: "upload expired — please upload the PDF again" });
      const name = String(nickname || "").trim().slice(0, 40);
      if (!name) return json(res, 400, { error: "a pickup name is required" });
      const q = quote({ pages: up.pages, copies: Number(copies) || 1, color: !!color });
      const order = {
        id: randomUUID().slice(0, 8), customerToken: randomBytes(18).toString("hex"),
        createdAt: new Date().toISOString(), nickname: name, filename: up.filename,
        ...q, status: "awaiting_payment", history: [{ status: "awaiting_payment", at: new Date().toISOString() }],
        queueNumber: null, pickupCode: null, paymentMode: SIMULATION ? "simulation" : "fiber-testnet",
      };
      if (SIMULATION) {
        order.invoiceAddress = "SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE-" + order.id;
        order.paymentHash = null; order.invoiceStatus = "Simulated";
      } else {
        const st = await fiberStatus();
        if (!st.online) return json(res, 503, { error: "Fiber node is offline. The order was NOT created and nothing was charged. Start the nodes (see README) and try again." });
        const inv = parseNewInvoice(await rpc(MERCHANT_RPC, "new_invoice", [{
          amount: toHex(q.shannons), currency: "Fibt",
          description: `CetakDulu order ${order.id}: ${q.pages}p x${q.copies} ${q.color ? "colour" : "B/W"}`,
          expiry: toHex(900),
        }]));
        order.invoiceAddress = inv.invoiceAddress; order.paymentHash = inv.paymentHash; order.invoiceStatus = "Open";
      }
      order.expiresAt = new Date(Date.now() + 900e3).toISOString();
      order.file = path.join(DATA, "uploads", order.id + ".pdf");
      await rename(up.file, order.file); tmpUploads.delete(uploadId);
      db.orders.push(order); await save();
      const qr = await QRCode.toDataURL(order.invoiceAddress, { margin: 1, width: 280 });
      return json(res, 201, { order: publicOrder(order), customerToken: order.customerToken, qr });
    }

    const mOrder = p.match(/^\/api\/orders\/([\w-]+)(\/demo-pay)?$/);
    if (mOrder) {
      const o = db.orders.find((x) => x.id === mOrder[1]);
      if (!o) return json(res, 404, { error: "order not found" });
      const token = req.headers["x-customer-token"] || url.searchParams.get("token");
      if (token !== o.customerToken) return json(res, 403, { error: "wrong customer token" });
      if (mOrder[2] && req.method === "POST") {
        if (o.status !== "awaiting_payment") return json(res, 409, { error: `order is ${o.status}` });
        if (o.paymentMode === "simulation") {
          o.queueNumber = ++db.seq; o.pickupCode = pickupCode(); o.paidAt = new Date().toISOString();
          o.invoiceStatus = "SimulatedPaid"; transition(o, "queued"); await save();
          return json(res, 200, { order: publicOrder(o), note: "SIMULATED payment — no Fiber node was involved." });
        }
        // Real testnet payment from the demo's own second node (Node B).
        // The UI says exactly this; it is not the visitor's wallet.
        const pay = parsePayment(await rpc(PAYER_RPC, "send_payment", [{ invoice: o.invoiceAddress }], 30000));
        o.demoPayment = { ...pay, at: new Date().toISOString() };
        await save();
        for (let i = 0; i < 10 && o.status === "awaiting_payment"; i++) { await new Promise((r) => setTimeout(r, 700)); await refreshPayment(o); }
        try { o.demoPayment = { ...o.demoPayment, ...parsePayment(await rpc(PAYER_RPC, "get_payment", [{ payment_hash: o.paymentHash }], 5000)) }; await save(); } catch {}
        return json(res, 200, { order: publicOrder(o) });
      }
      await refreshPayment(o);
      const qr = o.status === "awaiting_payment" ? await QRCode.toDataURL(o.invoiceAddress, { margin: 1, width: 280 }) : null;
      return json(res, 200, { order: publicOrder(o), qr });
    }

    if (p.startsWith("/api/merchant/")) {
      if (!pinOk(req)) return json(res, 401, { error: "wrong merchant PIN" });
      if (p === "/api/merchant/orders") {
        for (const o of db.orders) await refreshPayment(o);
        const paid = db.orders.filter((o) => o.paidAt);
        return json(res, 200, {
          orders: [...db.orders].reverse().map((o) => ({ ...publicOrder(o), pickupCode: undefined, hasPickupCode: !!o.pickupCode })),
          summary: {
            paidOrders: paid.length,
            pagesPrinted: paid.reduce((s, o) => s + o.pages * o.copies, 0),
            testnetCkbReceived: formatCkb(paid.filter((o) => o.paymentMode === "fiber-testnet").reduce((s, o) => s + BigInt(o.shannons), 0n)),
            simulatedOrders: paid.filter((o) => o.paymentMode === "simulation").length,
          },
          fiber: await fiberStatus(),
        });
      }
      const mm = p.match(/^\/api\/merchant\/orders\/([\w-]+)\/(status|verify|file)$/);
      if (mm) {
        const o = db.orders.find((x) => x.id === mm[1]);
        if (!o) return json(res, 404, { error: "order not found" });
        if (mm[2] === "file") {
          if (!o.paidAt) return json(res, 409, { error: "file is released to the shop only after payment" });
          try { await stat(o.file); } catch { return json(res, 410, { error: "file already deleted (retention policy)" }); }
          res.writeHead(200, { "content-type": "application/pdf", "content-disposition": `attachment; filename="cetakdulu-${o.id}.pdf"` });
          return res.end(await readFile(o.file));
        }
        const data = JSON.parse((await body(req, 65536)).toString() || "{}");
        if (mm[2] === "verify") return json(res, 200, { ok: !!o.pickupCode && normalizeCode(data.code) === normalizeCode(o.pickupCode) });
        try { transition(o, data.status); } catch (e) { return json(res, 409, { error: e.message }); }
        if (data.status === "completed") { await unlink(o.file).catch(() => {}); o.fileDeletedAt = new Date().toISOString(); }
        await save();
        return json(res, 200, { order: { ...publicOrder(o), pickupCode: undefined } });
      }
    }

    if (p.startsWith("/api/")) return json(res, 404, { error: "not found" });
    const file = p === "/" ? "index.html" : p.slice(1);
    if (!/^[\w.-]+$/.test(file)) return json(res, 404, { error: "not found" });
    try {
      const content = await readFile(path.join(ROOT, "public", file));
      res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
      return res.end(content);
    } catch { return json(res, 404, { error: "not found" }); }
  } catch (e) {
    return json(res, e.code === 413 ? 413 : 500, { error: e.message || "server error" });
  }
});
server.listen(PORT, "127.0.0.1", () => console.log(`CetakDulu http://127.0.0.1:${PORT} mode=${SIMULATION ? "SIMULATION" : "fiber-testnet"}`));
