# CetakDulu — supporting document

## 1. Summary

**CetakDulu** — "Upload from your dorm. Pay per page. Come only to pick it up."

*CetakDulu* means "print it first" in Indonesian. It is a new, user-facing product built solo for this hackathon: order-ahead software for one existing campus copy shop in Purwakarta, Indonesia. A student uploads a PDF, the server counts the pages and quotes an exact per-page price, a self-run Fiber merchant node issues a CKB **testnet** invoice, and the order enters the shop queue — with a queue number and pickup code — only after that node reports the invoice `Paid`. The shop sees paid orders, downloads the file, moves the status, and verifies the code at the counter.

Why this product for Fiber: a print order is naturally metered per page, and Fiber's own documentation (published 7 December 2026) names payment "per second, per page, per request, or per unit consumed" as a fit, alongside multi-asset/stablecoin payments, multi-hop, HTLC and hold invoices: https://www.fiber.world/docs

It is also deliberately not a repeat of the existing Fiber Showcase (accessed 12 December 2026, https://www.fiber.world/showcase), which already contains a per-second audio player, community tipping, generic checkout, an L402 paywall, chat inside payments, micropayment games, a POS terminal concept, EV charging simulation, escrow, and agent/API payment demos. Per-page campus printing for an existing shop does not appear there.

- Hosted interface: `https://agitdut.github.io/cetakdulu/ (labelled static simulation)`
- Video demo: `see the CKBoost submission for the video link`
- Code: `https://github.com/agitdut/cetakdulu`

Testnet only. No real money, ever, in this demo.

## 2. Target audience, market research, PMF and user acquisition

Every number below has a source, a URL and a date or period. Old numbers are not dressed up as 2026 prices, and assumptions are labelled as assumptions.

### Audience

- **9,967,487 students and 4,416 higher-education institutions** in Indonesia, based on PDDikti data from October 2025 and BPS 2024, according to Kemdiktisaintek. This is the size of the national audience, **not** CetakDulu's TAM.
  Source: Kemdiktisaintek, PDDikti data October 2025, accessed 12 December 2026 — https://kemdiktisaintek.go.id/news/article/wamendiktisaintek-fauzan-dorong-peran-kampus-dalam-membangunan-kawasan-transmigrasi
- Internet penetration in Indonesia was **80.66%, about 229.43 million people, in 2025**, APJII survey 10 April–16 July 2025 with 8,700 respondents. This supports web access in general, not willingness to pay with Fiber.
  Source: GoodStats summarising APJII 2025 — https://goodstats.id/article/tingkat-penetrasi-internet-indonesia-tembus-80-pada-2025-raped

First users are much narrower than that: students who need assignments and reports printed and want an exact price before they travel, and **one** existing copy shop near campus in Purwakarta as the merchant. Not the initial target: large print houses, photo printing, complex binding, delivery, or every campus in Indonesia.

### Prices and evidence of digital print behaviour

- Printbox at Universitas Brawijaya was reported on **5 June 2023** at **Rp500 per black-and-white page, Rp1,000 colour, and a Rp500 service fee per print**; the flow was upload a document, choose options, pay digitally, receive a QR code. This is a useful historical benchmark for the demo, not a 2026 Purwakarta price survey.
  Source: Kota Malang Big Issue, 5 June 2023 — https://kotamalang.bigissue.id/pdf-post/printbox-kini-hadir-di-universitas-brawijaya
- Fakultas Teknik UI reported Printbox at **Rp500–Rp1,000 per sheet** and **about 30 transactions per day per machine**, after an MVP launched in March 2020; the page does not state a publication date, accessed 12 December 2026. The 30-per-day figure is one operator's historical benchmark, not a forecast for a Purwakarta shop.
  Source: FTUI, publication date not stated — https://eng.ui.ac.id/mahasiswa-ui-ciptakan-mesin-cetak-printbox-aman-dari-pencurian-data/
- The Universitas Brawijaya library page corroborates the same rates and flow and the automatic document deletion claim; accessed 12 December 2026: https://lib.ub.ac.id/id/berita/printbox-kini-hadir-di-universitas-brawijaya/

**What we do not have data for:** actual prices at shops around the campus in Purwakarta, pages per order, print frequency per student, queue times, and whether a shop wants web orders at all. All of that is **assumption / not yet measured**. We therefore do not build a TAM out of 9.97 million students multiplied by an invented frequency. The cheapest validation after the hackathon is recording real prices and interviewing a few shops and students; those results do not exist yet.

### QRIS: the comparison that has to be admitted

- Bank Indonesia's 2025 Indonesian Economic Report, summarised by GoodStats on 5 February 2026 (updated 9 October 2026), records **59.53 million QRIS users and 42.75 million merchants in 2025**.
  Source: https://goodstats.id/article/qris-tumbuh-pesat-sepanjang-2025-digunakan-lebih-dari-59-juta-orang-L9I0G ; the Bank Indonesia document referred to: https://www.bi.go.id/id/publikasi/laporan/Documents/LPI-2025_versi-lengkap.pdf
- Bank Indonesia's official page, last updated **19 October 2026**, lists QRIS merchant discount rates of **0% for micro businesses up to Rp500,000** (0.3% above that) and **0% for small, medium and large businesses up to Rp100,000** (0.7% above that); education is also 0% up to Rp100,000.
  Source: Bank Indonesia, updated 19 October 2026 — https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-qris.aspx

The arithmetic consequence is clear: a print order at Rp500 per page whose total sits below those thresholds can have a **QRIS fee of Rp0**. So the claim "Fiber saves the shop QRIS fees" would be false for this case, and we do not make it.

### Crypto accounts are not evidence of payment demand

- OJK, summarised by Bareksa on 9 December 2026, records **23.69 million crypto asset consumer accounts as of October 2026**. Accounts are not unique people, active users, CKB holders, or people who want to pay for printing with crypto.
  Source: https://www.bareksa.com/berita/kripto/2026-12-09/akun-kripto-tembus-2369-juta-transaksi-turun-135

At most this shows familiarity with crypto assets. It is not evidence of product-market fit, and we do not use it as such.

### Product-market fit: proven, and not proven

**Proven by the existing market:** Indonesian students have used upload, pay, and pick up or scan services for campus printing, and the historical Printbox benchmark is Rp500 black-and-white / Rp1,000 colour with about 30 transactions per day per machine in the FTUI report. That proves the problem and the basic behaviour. It does not prove CetakDulu, or Fiber, is wanted.

**CetakDulu's PMF hypotheses (assumptions):**

1. Students value an exact price and not waiting at the counter more than they value a new payment method by itself.
2. A shop that already owns printers will accept a web queue if it does not have to buy a kiosk and orders only arrive after they are paid.
3. A pickup code and file deletion reduce confusion and worry about documents being mixed up.

**Not proven:** any of the three in Purwakarta; willingness to use a Fiber wallet and channel; the shop's economics; and a compliant commercial path. We state these as hypotheses and a test plan, not as "PMF achieved".

A sensible follow-up test: interview shops and students, record real prices and queue times, then trial the ordering prototype without claiming commercial crypto transactions. Metrics to look for: completed orders, time from upload to ready, orders never picked up, and whether the shop wants to continue. Any numeric target before baseline data exists is an **assumption**.

The narrow differentiator we can claim is **software for a copy shop that already exists**, not a new kiosk, with per-page metering and a Fiber payment status bound to the queue. Whether shops in Purwakarta want that is an **unvalidated assumption**, not a fact. The name CetakDulu is a working name; trademark and domain availability have not been legally checked.

### User acquisition

Because the commercial payment path is not proven compliant, acquisition has to be conditional and staged:

1. **Hackathon:** one demo shop, Fiber testnet, an end-to-end video, honest documentation.
2. **Problem validation:** one campus area in Purwakarta; recruit through the shop itself (a QR code at the counter), class groups, and student organisations. No national advertising for a one-shop product.
3. **Legal and product decision:** before any real transaction, get Indonesian legal and regulatory advice and determine whether a compliant structure exists. This document does not establish that structure.
4. **Only if a compliant path exists:** add shops one at a time in the same area, because local supply and pickup time matter more than download counts.
5. **Expansion:** other campuses only after one area shows repeat orders and shops that stay. The national student number is not an acquisition plan.

Realistic early channels are the shop counter, class groups, and assignment deadlines. Incentives, platform commission and acquisition cost have no data behind them yet; all are **assumptions** until tested.

## 3. "Why Fiber, and not QRIS?" — the honest answer

> For paying for commercial printing services in Indonesia today, QRIS is the legal, widespread choice, and for a normal print ticket its merchant discount rate can be 0%. CetakDulu does not claim Fiber replaces QRIS tomorrow. This demo tests whether a programmable micropayment rail — per-page invoices, off-chain channel payments, multi-hop routing, and the assets Fiber supports — can deliver a complete order-ahead experience. Its commercial value in Indonesia depends on a compliant path we have not proven.

The legal basis we found: Bank Indonesia, 13 January 2018, stated that virtual currency, including Bitcoin, is not recognised as legal tender and is prohibited as a means of payment in Indonesia; payment transactions in Indonesian territory must use rupiah under Law No. 7 of 2011, as summarised by Bank Indonesia.
Source: https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_200418.aspx

We therefore do **not** propose sponsored print credits, a licensed settlement partner, a sandbox, or any other production payment design as a proven way out. None of the sources we read establishes that such a design is lawful for this product. That is an open legal question, not a roadmap feature we can promise. Commercial viability in Indonesia is unproven and currently blocked by the rupiah rules, which lowers market viability, and we would rather say so than have a judge find it.

What Fiber does give this demo, concretely and without exaggeration: an invoice whose amount is computed server-side in integer shannons for an exact number of pages; a payment status our own node reports, which the queue can be bound to; an off-chain channel payment that settled in the evidence run with a 0-shannon fee on a direct channel; and a rail whose documentation covers multi-hop, hold invoices and multi-asset payments that we have **not** implemented and do not claim.

Other risks, stated plainly:

- **Fiber onboarding:** channels, liquidity, a node that must stay online, and no shared public LSP make the real experience heavier than QRIS. Inbound liquidity is the actual product problem: in our setup the payer opened the channel to the merchant.
- **Competitors:** Printbox and campus print services both prove and partly fill this need.
- **Privacy:** assignment PDFs and personal documents are sensitive; merchant access, retention and deletion have to be real, not marketing text.
- **Shop operations:** a jammed printer, no paper, a broken file and orders nobody picks up are not solved by a blockchain.
- **Prices:** 2023 rates are not 2026 Purwakarta rates; a local survey is still needed.
- **Solo:** depth of features is limited by one builder; we chose completeness and documentation over feature count.

## 4. Technical breakdown — Fiber

### Nodes and channel (real CKB testnet)

- Two self-run Fiber nodes from the official Nervos release, **`fnn` v0.10.1** (released 13 November 2026; the binary reports `fnn Fiber v0.10.1 (d9b6bbd 2026-11-14)`), installed from the official `fnn_v0.10.1-x86_64-linux.tar.gz` tarball with its SHA-256 verified against the GitHub API digest. The upstream `curl | bash` installer was not used.
- Official testnet configuration, changed only for local RPC/P2P ports, empty bootnodes (a local two-node network; public P2P was not attempted from our proxied VM), `announce_private_addr: true`, and the CKB RPC URL. `chain: testnet`.
- Disposable secp256k1 keys generated locally, mode 600, outside the app repository. No mainnet, no user funds, no user wallet.
- Testnet CKB from the Nervos Pudge Faucet (https://faucet.nervos.org/), 10,000 CKB per disposable address.
- A real channel opened by the payer node with 1,000 CKB funding, `public: true`; the merchant auto-accepted 100 CKB. State went NegotiatingFunding, CollaboratingFundingTx, AwaitingTxSignatures, AwaitingChannelReady, **ChannelReady** in about two minutes.
  - Channel id: `0x3802e00ec333347943a60d513cc100ec8cd086d165a9e8b27cf19c914258476a`
  - Funding transaction: `0x48ea5afebfc8a1575cbee0a3928844d0d4a0acc5ca54a3b576e8185c3cc002e3` — committed on CKB testnet, block `0x1646579`, channel output 1,100 CKB.
  - Initial spendable balances: payer 900 CKB, merchant 0 (100 CKB V2 reserve per side, as documented).
- Spike payments before the product existed: a 1 CKB invoice paid to `Success` / `Paid` with a 0 fee on the direct channel, balances moving exactly by the amount; then both nodes were stopped and restarted, the peers reconnected automatically, the channel stayed `ChannelReady` with balances intact, and a further 0.01 CKB invoice was paid successfully. That restart behaviour is why the demo is repeatable for the video.
- Resource use: about 42–52 MB RSS per `fnn` node, about 75 MB data directory per node, node start about 5–8 seconds until RPC answers, channel open about two minutes waiting on testnet confirmation.

One environment note, for reproducibility: in our VM, `fnn` could not reach the public CKB testnet RPC directly through the egress proxy (curl could), so the nodes point at a small local HTTP relay that forwards JSON-RPC to `https://testnet.ckb.dev/rpc`. On a normal public server that relay is unnecessary; point `fnn` directly at a trusted CKB testnet RPC.

### Invoice flow in the product

```
Browser (public/, no framework)
  -> thin Node.js backend (server.mjs, one dependency: qrcode)
       -> fnn merchant JSON-RPC  127.0.0.1:18227  (new_invoice, get_invoice)
       -> fnn demo payer JSON-RPC 127.0.0.1:18237 (send_payment, demo only)
  orders: data/orders.json (atomic writes)   uploads: data/uploads/
```

1. `POST` an upload; the server validates the PDF and counts pages itself. The customer never types a page count.
2. Create an order; the backend computes the amount server-side in integer shannons (1 CKB = 100,000,000 shannons) and calls `new_invoice` on the merchant node with a hex amount, currency `Fibt` (testnet), a 15-minute expiry and the order reference. One invoice per order.
3. The payment page shows the `fibt1…` invoice, a QR code generated from that string, the amount, the expiry and a live status. The customer page polls our server every 1.5 seconds.
4. The backend answers from `get_invoice` on our own node. An order is paid **only** when that returns `Paid`. A client claim is never enough.
5. On `Paid`, the order is queued with a queue number and an 8-character CSPRNG pickup code (31-character alphabet), and the file becomes available to the shop.
6. The merchant dashboard moves `queued → printing → ready → completed`, with no skipping, verifies the code the customer presents (codes are not shown in the dashboard), and completion deletes the PDF.

`fnn` RPC is never exposed: the browser talks only to our API, and the RPC ports stay on localhost, which upstream documentation also warns about. Polling is enough for this MVP because direct-channel payment proved fast; `fnn` has a WebSocket pubsub we did not need.

Stack choice: Node.js 20 or later standard library plus `qrcode`. No framework, no build step, no database server — four source files, which is what a solo builder can run on the same small machine as `fnn` and audit quickly. PDF parsing is our own tested parser rather than a large dependency, with its limits noted below. Nine unit tests.

Hosting constraint, stated rather than hidden: `fnn` is a persistent process with channel state on disk, so a Fiber-connected deployment needs a real server and backups of the node data directory, not stateless serverless. A hosted interface without a node should use the labelled simulation mode plus the demo video, which is what the announcement allows: a hosted interface and a video showing the Fiber-connected function.

### Evidence from the end-to-end testnet run

From `evidence/e2e-order-paid.json` (2026-12-11T23:11:56.647Z, network recorded as "CKB testnet (Pudge), Fiber fnn v0.10.1, self-run merchant+payer nodes"):

- Quote: 7 pages counted server-side from `laporan-praktikum.pdf`, 2,706 bytes.
- Order `add2c5e5`: 7 pages, 2 copies, black-and-white, Rp500 per page, Rp7,000 printing plus Rp500 service fee = **Rp7,500**, at the declared demo conversion of Rp10,000 per testnet CKB = **75,000,000 shannons = 0.75 CKB**.
- Payment mode `fiber-testnet`, a real `fibt1…` invoice, payment hash `0xf2ba0ba77ebeb3e4d7712787139a5d8552ebd64834c91c4fce4b258358bea9a2`, invoice status **`Paid`**, demo payment status **`Success`**, fee **0 shannons**.
- Queue number 1, pickup code verified (the code itself is redacted in the evidence file), merchant saw the order, merchant summary at that point 1 paid order, 14 pages, 0.75 testnet CKB received, 0 simulated orders.
- Channel `0x3802e00ec333347943a60d513cc100ec8cd086d165a9e8b27cf19c914258476a`, state `ChannelReady`, node version 0.10.1, payer online. The 1.01 CKB local balance in that file was a 3-second-cached pre-payment read, which the final-state file says explicitly.

From `evidence/e2e-final-state.json`, after the API end-to-end order, a full UI end-to-end order with screenshots, and the merchant transitions:

- Order `add2c5e5`: completed through queued, printing, ready, completed via the merchant API, PDF deleted on completion, invoice `Paid`, 0.75 CKB, payment Success with 0 shannons fee, **`payMs` 788**.
- Order `44818ae6`: queued, invoice `Paid`, 0.75 CKB, payment Success with 0 shannons fee, **820 ms from pay to pickup code in the UI**.
- Merchant summary: **2 paid orders, 28 pages, 1.5 testnet CKB received, 0 simulated orders**. Final merchant channel balance **2.51 CKB** = 1.01 + 0.75 + 0.75, channel still `ChannelReady`.
- Negative checks: invalid status transition **409**, wrong merchant PIN **401**, offline order creation **503 with no order created**, non-PDF upload **422**, and the simulation invoice label `SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE-...`.

No preimages, keys or customer tokens are in the evidence files. Screenshots cover the quote, the invoice and QR code, the paid pickup code, the shop dashboard, how it works, and mobile.

### Security, privacy and known limits

- `fnn` RPC never exposed; invoice amounts and payment status come from our server and node.
- Uploads: 20 MB cap, PDF magic and page-tree validation, encrypted PDFs rejected, random filenames, a customer token per order, and a merchant PIN with constant-time comparison for the dashboard and file download.
- Retention: the PDF is deleted when the order is completed; abandoned temporary uploads are cleaned after an hour. Unpaid order files are not yet auto-deleted on invoice expiry — a known gap, not a hidden one.
- Data, keys, `.env` and PDFs are gitignored. Pickup codes are not shown in the dashboard.
- Known limits: a single shared merchant PIN with no accounts or rate limiting; JSON file persistence, fine for one shop and not for many; our PDF parser counts page dictionaries in plain objects and object streams and may reject exotic or unusually linearized PDFs rather than guess; no HTTPS termination in the app itself (put a reverse proxy in front); the demo payer endpoint must be disabled or removed in any real deployment.
- Not tested or not claimed: P2P to public testnet bootnodes from our VM, multi-hop routing, keysend, hold invoices, UDT/stablecoin, the browser WASM node, and a hosted LSP. Our public channel was announced only to the local peer, so other public nodes will not find a route to us in this setup. `fnn` v0.10.1 is still actively developed, so the version is pinned for this hackathon.

## 5. Fully working vs mocked or simulated

| Part | Status | Exactly what that means |
|---|---|---|
| Server-side PDF page counting | **Working** | Counts pages including those in FlateDecode object streams; non-PDF and encrypted files rejected (422 in evidence). Exotic PDFs may be rejected rather than guessed. |
| Per-page pricing | **Working, demo rates** | Exact integer-shannon amounts computed server-side. Rp500 / Rp1,000 / Rp500 are a 2023 Printbox benchmark, not a 2026 local survey. |
| Rupiah to CKB conversion | **Declared demo value** | Rp10,000 = 1 testnet CKB, arbitrary and labelled in the UI. Not a market rate, no live price feed. |
| Fiber merchant node | **Working, self-run** | `fnn` v0.10.1 official release, testnet, issues `fibt1…` invoices. No shared public LSP exists, so we run it. |
| Payment channel | **Working, real testnet** | Channel `0x3802e00e…258476a`, funding tx `0x48ea5afe…c3cc002e3` committed on CKB testnet, `ChannelReady`, survives node restarts. Local two-node network; no public bootnode routing. |
| Invoice payment and detection | **Working, real testnet** | `Open → Paid` from our node's `get_invoice`, payment `Success`, 0 shannon fee on the direct channel, 788 ms recorded. The browser never decides an order is paid. |
| Customer wallet | **Simulated ownership** | "Pay with the demo wallet" pays from the demo's own second testnet node, because a visitor has no channel to this shop. The payment is real; who owns the wallet is what is simulated. The UI says so. |
| Queue, pickup code, status flow | **Working** | Queue numbers, CSPRNG pickup codes, `awaiting_payment → queued → printing → ready → completed` with no skipping (409 on an invalid transition). |
| Merchant dashboard | **Working** | PIN-protected, paid orders only, file released after payment, code verification, simple daily summary in testnet terms — never called real revenue. |
| File deletion | **Working, one gap** | PDF deleted on completion, abandoned temp uploads cleaned after an hour. Unpaid order files are not yet auto-deleted on invoice expiry. |
| Hosted interface without a node | **Labelled simulation, opt-in** | `CETAKDULU_SIMULATION=1` must be enabled explicitly by the operator, shows a simulation banner, and labels invoices `SIMULATED-INVOICE-NOT-A-REAL-FIBER-INVOICE-…`. Offline never silently becomes simulated: node down means quotes still work and order creation returns 503. |
| Printing itself | **Manual, by design** | Staff download the PDF and print on the printer they already own. No printer integration is claimed. |
| Multi-shop, map, delivery, chat, ratings, promos, social accounts | **Not built** | Cut from the MVP on purpose. |
| DOCX and images, PDF editing, paper, binding and lamination menus | **Not built** | One PDF per order, black-and-white or colour, copies. |
| Native mobile app, notifications | **Not built** | Responsive web interface only. |
| Mainnet, live CKB/IDR rate, real money | **Not built, not claimed** | Testnet only. |
| Multi-hop, hold invoices, UDT/stablecoin, keysend, browser WASM node, hosted LSP | **Not tested** | Documented by Fiber, not implemented here. Hold invoices were deliberately left out of a short solo build because they add failure states. |
| A real shop and real student users | **Not yet** | One demo shop, no interviewed shop, no measured local prices or queue times. Hypotheses, not validation. |
| Compliant commercial payment path in Indonesia | **Unproven** | Blocked by the rupiah rules as we understand them; legal advice is a mandatory gate. |

## 6. Roadmap and go-to-market

### Roadmap

- **Hackathon version:** one shop, PDF, Fiber testnet invoice, queue, dashboard, pickup code.
- **Next, if the demo is stable:** status notifications, limited reprints, opening hours, and better merchant reporting.
- **Research, not promises:** hold invoices for conditional payment states, multi-asset and stablecoin testnet payments as documented by Fiber, and multiple shops.
- **Mandatory gate before anything commercial:** Indonesian legal advice, file security, a retention policy, and validation with a real shop and real students.

There is no mainnet launch date and no revenue line in this roadmap, because there is no basis for either.

### Go-to-market

Conditional and staged, for the reason given in section 3:

1. **Hackathon:** one demo shop, Fiber testnet, end-to-end video, honest documentation.
2. **Problem validation:** one campus area in Purwakarta, recruited through the shop counter, class groups and student organisations.
3. **Legal and product decision:** Indonesian legal and regulatory advice before any real transaction, to determine whether a compliant structure exists.
4. **Only if a compliant path exists:** add shops one at a time in the same area, because local supply and pickup time matter more than download counts.
5. **Expansion:** other campuses only after one area shows repeat orders and shops that stay.

The pitch is the experience and the evidence, not payment ideology: per-page metering is the product, Fiber is the rail being tested; Printbox is named as both proof of behaviour and a competitor; QRIS at 0% and the rupiah rules are stated before a judge has to ask; and what is real, testnet, simulated and unvalidated is separated explicitly.

## 7. AI allowance

AI assistance was used to build this project. Research, implementation, testing and documentation were done with an AI coding assistant under my direction, and I am stating that rather than leaving it to be guessed.

The announcement says successful submissions may claim up to $20 in AI allowance. I am **not** stating a specific cost figure, because I do not have a verified, itemised cost for this project to attach, and inventing one would be worse than claiming nothing. If a claim mechanism opens and receipts or a usage record are required, I will provide what I can document and claim no more than that, up to the $20 cap. When checked on 12 December 2026 there was no separate AI allowance quest on CKBoost, so this section is the disclosure; the claim itself depends on a mechanism being opened.

## 8. Team

**Solo.**

- **Agit Dut** — Informatics Engineering student at STT Wastukancana, Purwakarta, Indonesia.
- Telegram: @Agitdut
- Role: everything — product, Fiber nodes, backend, interface, evidence, documentation, with AI assistance as disclosed above.

No other team members. Being solo is also a stated limit: the scope was chosen so one builder could finish a complete, evidenced flow rather than a wide, shallow one.

## 9. Sources

- Nervos Talk, "Show Me the Use Case: Fiber Network Product Hackathon announcement", accessed 12 December 2026: https://talk.nervos.org/t/show-me-the-use-case-fiber-network-product-hackathon-announcement/11371
- Fiber documentation, published 7 December 2026: https://www.fiber.world/docs
- Fiber Showcase, accessed 12 December 2026: https://www.fiber.world/showcase
- Fiber quick start and API reference: https://www.fiber.world/docs/quick-start/run-a-node , https://www.fiber.world/docs/api-reference
- Official Fiber repository and releases: https://github.com/nervosnetwork/fiber
- Nervos Pudge Faucet: https://faucet.nervos.org/
- Kemdiktisaintek, PDDikti data October 2025: https://kemdiktisaintek.go.id/news/article/wamendiktisaintek-fauzan-dorong-peran-kampus-dalam-membangunan-kawasan-transmigrasi
- GoodStats summarising APJII 2025: https://goodstats.id/article/tingkat-penetrasi-internet-indonesia-tembus-80-pada-2025-raped
- Kota Malang Big Issue, 5 June 2023: https://kotamalang.bigissue.id/pdf-post/printbox-kini-hadir-di-universitas-brawijaya
- FTUI, publication date not stated: https://eng.ui.ac.id/mahasiswa-ui-ciptakan-mesin-cetak-printbox-aman-dari-pencurian-data/
- Universitas Brawijaya library: https://lib.ub.ac.id/id/berita/printbox-kini-hadir-di-universitas-brawijaya/
- GoodStats on QRIS 2025, 5 February 2026, updated 9 October 2026: https://goodstats.id/article/qris-tumbuh-pesat-sepanjang-2025-digunakan-lebih-dari-59-juta-orang-L9I0G
- Bank Indonesia, 2025 Indonesian Economic Report: https://www.bi.go.id/id/publikasi/laporan/Documents/LPI-2025_versi-lengkap.pdf
- Bank Indonesia, QRIS MDR, updated 19 October 2026: https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-qris.aspx
- Bank Indonesia, 13 January 2018: https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_200418.aspx
- Bareksa summarising OJK, 9 December 2026: https://www.bareksa.com/berita/kripto/2026-12-09/akun-kripto-tembus-2369-juta-transaksi-turun-135
