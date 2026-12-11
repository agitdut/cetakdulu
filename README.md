# CetakDulu

**Upload from your dorm. Pay per page. Come only to pick it up.**

*CetakDulu* means "print it first" in Indonesian. It is order-ahead software
for one existing campus copy shop in Purwakarta, Indonesia: a student uploads
a PDF, the server counts the pages and quotes an exact price, a self-run
[Fiber Network](https://www.fiber.world/docs) merchant node issues a CKB
**testnet** invoice, and the order enters the shop queue — with a queue number
and pickup code — only after that node reports the invoice `Paid`. The shop
sees paid orders, downloads the file, moves the status, and verifies the code
at the counter.

Built solo for the Fiber Network Product Hackathon. UI is bilingual
(English default for judges, one-click Bahasa Indonesia).

**Try it:** https://agitdut.github.io/cetakdulu/ — a **labelled static
simulation** (no Fiber node, no server; your PDF is counted in your own
browser and never uploaded). The real Fiber testnet flow is shown in the
demo video linked from the CKBoost submission and evidenced in
[`evidence/`](evidence/); run it yourself with the steps below.

![Quote](evidence/01-order-quote.png)
![Fiber testnet invoice](evidence/02-fiber-invoice.png)
![Paid, queue number and pickup code](evidence/03-paid-pickup-code.png)
![Shop dashboard](evidence/04-shop-dashboard.png)

## Working vs simulated (read this first)

**Real**

- Server-side PDF page counting, including pages packed in FlateDecode object
  streams; non-PDF and encrypted files are rejected. Exact per-page pricing in
  integer shannons (1 CKB = 100,000,000 shannons).
- A self-run Fiber merchant node (`fnn` v0.10.1, official Nervos release)
  issues `fibt1…` invoices; a second node pays them over a real CKB testnet
  (Pudge) payment channel whose funding transaction is on-chain
  (channel `0x3802e00e…258476a`, funding tx `0x48ea5afe…c3cc002e3`).
- An order becomes paid **only** when the merchant node's `get_invoice`
  returns `Paid`. The browser never talks to fnn RPC.
- Queue numbers, CSPRNG pickup codes, merchant status flow
  (`awaiting_payment → queued → printing → ready → completed`, no skipping),
  file released to the shop only after payment, PDF deleted on completion.

**Simulated / limited**

- The customer wallet. There is no shared public LSP and a visitor has no
  channel to this shop, so "Pay with the demo wallet" pays from the demo's own
  second testnet node. The payment is a real Fiber testnet payment; the
  ownership of the wallet is what is simulated. The UI says exactly this.
- `Rp10,000 = 1 testnet CKB` is an arbitrary, declared demo conversion, **not**
  a market rate. Page prices (Rp500 B/W, Rp1,000 colour, Rp500 service) are a
  2023 Printbox benchmark, not a 2026 local survey.
- One shop, one PDF per order, B/W or colour + copies. No binding menu,
  printer integration, notifications, delivery, multi-hop, UDT/stablecoin, or
  hold invoices.
- `CETAKDULU_SIMULATION=1` exists for a static/hosted interface with no node.
  It must be enabled explicitly by the operator, shows a simulation banner,
  and labels invoices `SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE-…`.
  **Offline never silently becomes simulated:** with the node down, quotes
  still work and order creation returns 503.

**Why not QRIS?** For a commercial print shop in Indonesia today, QRIS is the
legal, widespread choice and its merchant fee can be 0% for a normal print
ticket. This demo does not claim Fiber replaces QRIS; it tests whether a
programmable micropayment rail can deliver a complete per-page order-ahead
experience. Commercial crypto payment for services in Indonesia is blocked by
the rupiah rules as we understand them, so any commercial path needs
Indonesian legal advice first. Testnet only; no real money, ever, in this demo.

## Architecture

```
Browser (public/, no framework)
  -> thin Node.js backend (server.mjs, one dependency: qrcode)
       -> fnn merchant JSON-RPC  127.0.0.1:18227  (new_invoice, get_invoice)
       -> fnn demo payer JSON-RPC 127.0.0.1:18237 (send_payment, demo only)
  orders: data/orders.json (atomic writes)   uploads: data/uploads/
```

Amounts are computed server-side; one invoice per order, 15-minute expiry;
the customer page polls every 1.5 s. fnn RPC ports must stay on localhost —
upstream docs warn the RPC is dangerous if exposed.

Stack choice: Node.js ≥20 standard library + `qrcode`. No framework, no build
step, no database server: the whole product is four source files, which is
what a solo builder can run on the same small machine as `fnn` and audit
quickly. PDF parsing is our own tested parser (`lib/core.mjs`) rather than a
large dependency; its limits are noted below.

## Run it

Prerequisite: two Fiber testnet nodes with a `ChannelReady` channel between
them (merchant RPC 18227, payer 18237), following the official docs at
<https://www.fiber.world/docs/quick-start/run-a-node>. In our VM the nodes
also need a local CKB RPC relay because of the egress proxy; on a normal
server, point fnn directly at a trusted CKB testnet RPC.

```bash
# 1) Run two Fiber testnet nodes following the official quick start
#    (https://www.fiber.world/docs/quick-start/run-a-node): merchant RPC
#    127.0.0.1:18227, demo payer 127.0.0.1:18237, funded from the Nervos
#    Pudge faucet, with a ChannelReady channel between them. Keep node keys
#    and data outside this repository. Our verified setup is documented in
#    documentation/TECHNICAL-SPIKE.md.

# 2) App
npm install
npm start                                    # http://127.0.0.1:4173
npm test                                     # 9 unit tests
```

Environment: `PORT` (4173), `FIBER_MERCHANT_RPC`, `FIBER_PAYER_RPC`,
`CETAKDULU_MERCHANT_PIN` (default `demo1234` — **change it**),
`CETAKDULU_SIMULATION=1` (off by default), `CETAKDULU_DATA`.

Hosting note: fnn is a persistent process with channel state on disk, so a
Fiber-connected deployment needs a real server (and backups of the node data
directory), not stateless serverless. A hosted interface without a node
should use the labelled simulation mode plus the demo video.

## Security & privacy

- fnn RPC never exposed; invoice amounts and status come from our server/node.
- Uploads: 20 MB cap, PDF magic + page-tree validation, encrypted PDFs
  rejected, random filenames, customer token per order, merchant PIN
  (constant-time compare) for the dashboard and file download.
- Retention: the PDF is deleted when the order is completed; abandoned temp
  uploads are cleaned after an hour. Unpaid order files are not yet
  auto-deleted on invoice expiry — a known gap.
- `data/`, keys, `.env`, and PDFs are gitignored. Pickup codes are 8 chars
  from a 31-char alphabet via CSPRNG and are not shown in the dashboard
  (the shop verifies a code the customer presents).
- Known limits: single shared merchant PIN (no accounts/rate limiting), JSON
  file persistence (fine for one shop, not many), our PDF parser counts page
  dictionaries in plain objects + object streams and may reject exotic or
  linearized-in-unusual-ways PDFs rather than guess, no HTTPS termination
  (put a reverse proxy in front), demo payer endpoint must be disabled or
  removed in any real deployment.

## Evidence

[`evidence/`](evidence/): `e2e-order-paid.json` — a 7-page PDF,
2 copies B/W, Rp7,500 = 0.75 testnet CKB, invoice `Open → Paid`, payment
`Success`, fee 0 shannons, queue #1, pickup code verified — plus screenshots
of quote, invoice/QR, paid code, dashboard, how-it-works, and mobile. No
preimages, keys, or customer tokens in evidence.

## More documentation

- [`documentation/SUPPORTING-DOCUMENT.md`](documentation/SUPPORTING-DOCUMENT.md) — audience, market research with sources, PMF, roadmap, working-vs-simulated table.
- [`documentation/PRODUCT-AND-MARKET.md`](documentation/PRODUCT-AND-MARKET.md) — product research (Bahasa Indonesia).
- [`documentation/TECHNICAL-SPIKE.md`](documentation/TECHNICAL-SPIKE.md) — how the real Fiber testnet nodes, channel and payments were verified (Bahasa Indonesia).
- [`docs/`](docs/) — the static, labelled simulation served by GitHub Pages. It reuses the same UI with an in-browser simulated API; it is **not** the Fiber-connected product.
