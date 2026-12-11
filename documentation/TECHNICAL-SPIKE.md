# Fiber Network — Technical Spike (12 Des 2026, ~06:00–06:10 WIB)

**Verdict: JALUR NYATA TERBUKTI END-TO-END di CKB testnet (Pudge).** Dua node
Fiber resmi lokal, channel asli di testnet (funding tx committed on-chain),
invoice `fibt1…` dibuat node merchant, dibayar node payer, status
`Success`/`Paid`, saldo channel berubah persis nominalnya, dan setelah
restart kedua node channel tetap `ChannelReady` lalu pembayaran kedua
berhasil lagi. Tidak ada mainnet, dana user, akun, atau wallet user.

## Sumber yang dibaca

- Pengumuman: https://talk.nervos.org/t/show-me-the-use-case-fiber-network-product-hackathon-announcement/11371
  (tanpa shared public LSP; tim menjalankan Fiber lokal/server sendiri;
  hosted interface + video cukup; jelaskan working vs mocked).
- Dokumentasi resmi: https://www.fiber.world/docs ,
  https://www.fiber.world/docs/quick-start/run-a-node ,
  https://www.fiber.world/docs/res/cheat-code ,
  https://www.fiber.world/docs/api-reference
- Showcase: https://www.fiber.world/showcase (Fiber Checkout, L402,
  Audio Player per-detik, EV Charging, Fiber Link, Fiber Studio, dll. —
  pelajaran: paywall/checkout/metered sudah ada contoh komunitas; produk
  kita harus beda di audience, bukan sekadar "invoice demo").
- Fiber Hackathon documentation (indeks README via browser):
  https://github.com/RetricSu/fiber-hackathon-docs — berisi resources,
  onboarding, tutorial game/L402/hosted-LSP.
  **CATATAN KEAMANAN:** clone lokal repo docs itu
  (`spike/fiber-hackathon-docs/`) gagal pemeriksaan risiko eksekusi
  runtime, jadi isinya TIDAK dijalankan/dipakai sebagai sumber perintah
  dalam spike ini. Semua langkah di bawah dari dokumentasi resmi
  fiber.world + repo resmi Nervos. Jangan jalankan apa pun dari clone itu
  tanpa go-ahead user.
- Repo/rilis resmi: https://github.com/nervosnetwork/fiber
  (default branch `develop`; saat dibaca HEAD
  `b417b1dcd20cb7d3d56fb2976505ac7f3df0a07a`).

## Versi & instalasi (biner resmi, bukan build Rust)

- Rilis terbaru: **v0.10.1** (13 Nov 2026), biner melaporkan
  `fnn Fiber v0.10.1 (d9b6bbd 2026-11-14)`.
- Aset: `fnn_v0.10.1-x86_64-linux.tar.gz`, SHA-256 terverifikasi sama
  dengan digest GitHub API:
  `4baa27eb38ff8b326717877061aeaae6230f4de81c23ec7d9debbf8f2a477b99`
- Isi tarball: `fnn`, `fnn-cli`, `config/testnet/config.yml`,
  `config/mainnet/config.yml`. Diekstrak ke `spike/fnn-0.10.1/`
  (tar mengeluh ownership uid 1001 — tidak fatal, file tetap terekstrak).
- Installer one-liner `curl | bash` dari README TIDAK dipakai (prinsip:
  jangan pipa script eksternal ke shell); tarball resmi + checksum cukup.
- Syarat upstream: CKB node v0.209.0+ untuk RPC yang ditunjuk fnn.

Perintah reproduksi instal:

```bash
cd spike
curl -sSL -o fnn_v0.10.1-x86_64-linux.tar.gz \
  https://github.com/nervosnetwork/fiber/releases/download/v0.10.1/fnn_v0.10.1-x86_64-linux.tar.gz
sha256sum fnn_v0.10.1-x86_64-linux.tar.gz   # cocokkan digest di atas
mkdir -p fnn-0.10.1 && tar xzf fnn_v0.10.1-x86_64-linux.tar.gz -C fnn-0.10.1
./fnn-0.10.1/fnn --version
```

## Blocker VM yang ditemukan + workaround (penting)

1. `https://testnet.ckbapp.dev/` dan `https://testnet.ckb.dev/` (root)
   timeout dari VM; path `/rpc` menjawab:
   `https://testnet.ckb.dev/rpc` dan `https://testnet.ckbapp.dev/rpc`
   (`get_tip_block_number`, `get_indexer_tip`, `get_cells` semua jalan
   via curl).
2. fnn yang ditunjuk langsung ke `https://testnet.ckb.dev/rpc` tetap mati
   saat init, error persis:

   ```
   Error: Exit because failed to init contracts context: Cannot resolve cell dep for type id Script { code_hash: Byte32(0x00000000000000000000000000000000000000000000000000545950455f4944), hash_type: Byte(0x01), args: Bytes(0x3cb7c0304fe53f75bb5727e2484d0beae4bd99d979813c6fc97c3cca569f10f6) }
   ```

   Query `get_cells` yang sama via curl berhasil, jadi masalahnya klien
   HTTP Rust fnn vs egress proxy VM (curl lolos, klien lain tidak —
   pola yang sama pernah terlihat di VM ini). Egress langsung tanpa proxy
   juga gagal (TLS wrong version).
3. Workaround terverifikasi: `spike/ckb-rpc-relay.py` — relay HTTP lokal
   `127.0.0.1:18114` yang meneruskan tiap POST JSON-RPC via curl ke
   `https://testnet.ckb.dev/rpc`. Config fnn:
   `ckb.rpc_url: "http://127.0.0.1:18114/"`. Setelah itu fnn init mulus.
   Di server publik normal (tanpa proxy VM ini) relay tidak diperlukan —
   tunjuk langsung ke RPC CKB testnet tepercaya.

## Topologi spike

| | Node A (merchant) | Node B (payer) |
|---|---|---|
| RPC | `http://127.0.0.1:18227/` | `http://127.0.0.1:18237/` |
| P2P | `/ip4/127.0.0.1/tcp/18228` | `/ip4/127.0.0.1/tcp/18238` |
| Pubkey | `03a7cd6793a411cb6052efeb28ceb68e14b790479c54771427c5e654c7469d6ffc` | `032e5237d74625fce3b01b00c7f75dad827fae3a0f1eeb630b1b791efd97533aec` |
| PeerId | `QmTQKKJDVtjTfTpP3WmL3JqWkhJwpVnE8iJD6sax1Us6s8` | `QmVgKxoxB7GfM8z8d7PQTv3qJvD8zDb634ppg8nvVLmC5q` |
| Alamat CKB testnet | `ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsq0wh77hcysazza9rzf45py3qfvtfnwl3ks24ffn5` | `ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsqg4vy4x7nd9tecc6tc4c53m8jqnjfqwh8sanw06t` |

Config = `config/testnet/config.yml` resmi dengan perubahan hanya:
port RPC/P2P lokal, `bootnode_addrs: []` (jaringan lokal dua node; P2P
publik tidak dicoba dari VM ber-proxy ini), `announce_private_addr: true`,
`ckb.rpc_url` ke relay lokal. Salinan publik: `config-node-a.yml`,
`config-node-b.yml`. `chain: testnet`, chain_hash
`0x10639e0895502b5688a6be8cf69460d76541bfa4821629d86d62ba0aae3f9606`.

Kunci: secp256k1 disposable dibuat lokal (`secrets`), file
`.keys/node-*/ckb/key` mode 600, password enkripsi `.keys/password`
mode 600, `.keys/` di-`.gitignore` dan di luar repo app. Saat start
pertama fnn memigrasi key plaintext → terenkripsi (log: "secret key
migration done"). Nilai kunci/password tidak ada di dokumen/bukti ini;
`payment_preimage` di file bukti di-redact.

## Bukti langkah demi langkah

File bukti JSON non-secret di direktori ini: `evidence-01` s.d. `evidence-05`.

1. **Node jalan + RPC** (`evidence-01`): `node_info` A/B →
   `version 0.10.1`, `commit_hash "d9b6bbd 2026-11-14"`, fitur
   `GOSSIP_QUERIES_REQUIRED, BASIC_MPP_REQUIRED, TRAMPOLINE_ROUTING_REQUIRED, CHANNEL_V2_OPTIONAL`.
2. **Peer connect**: `connect_peer` B→A (multiaddr A) → `list_peers`
   kedua sisi menampilkan satu sama lain.
3. **Invoice tanpa channel**: `new_invoice` 1 CKB di A →
   `fibt1000000001pc5av2…`, `parse_invoice` di B cocok,
   `get_invoice` status `Open`. (Invoice bisa dibuat sebelum ada
   likuiditas — berguna untuk UX, tapi pembayaran butuh channel.)
4. **Faucet testnet**: Nervos Pudge Faucet (https://faucet.nervos.org/)
   tidak memakai captcha/akun di UI resminya; pilihan nominal UI hanya
   10.000/100.000 CKB (2.000 ditolak: `422 "Params amount is not valid."`).
   Klaim minimum 10.000 CKB per alamat disposable (claim id 709201,
   709202), saldo on-chain `0xe8d4a51000` = 10.000 CKB masing-masing
   setelah ~90 detik.
5. **Channel asli** (`evidence-02/03`): `open_channel` dari B,
   funding 1.000 CKB, `public: true` → A auto-accept 100 CKB
   (default `auto_accept_channel_ckb_funding_amount` 0x2540be400).
   State: NegotiatingFunding → CollaboratingFundingTx →
   AwaitingTxSignatures → AwaitingChannelReady → **ChannelReady**
   dalam ~2 menit. Channel id
   `0x3802e00ec333347943a60d513cc100ec8cd086d165a9e8b27cf19c914258476a`.
   Funding tx testnet
   `0x48ea5afebfc8a1575cbee0a3928844d0d4a0acc5ca54a3b576e8185c3cc002e3`
   — `committed`, blok `0x1646579`, output channel 1.100 CKB.
   Saldo dapat-dibelanjakan awal: B 900 CKB, A 0 (reserve V2 100 CKB
   per sisi, sesuai docs).
6. **Pembayaran invoice e2e** (`evidence-04`): invoice baru 1 CKB di A
   (payment_hash
   `0x655386cc1dee14863d86b24914667eea727cd0a6c19f11deef2b8c8df0da2bf5`),
   `send_payment` di B → `Created`, poll pertama (3 dtk) sudah
   `get_payment: Success`, `get_invoice: Paid`, fee `0x0` (direct
   channel). Saldo: A 0→1 CKB, B 900→899 CKB.
7. **Restart** (`evidence-05`): kedua fnn di-SIGTERM, dinyalakan lagi;
   peer tersambung lagi otomatis, channel tetap `ChannelReady` dengan
   saldo utuh, invoice 0,01 CKB dibayar → `Success`/`Paid`, A = 1,01 CKB.
   Ini jalur demo yang bisa diulang untuk video.

## Contoh RPC (JSON-RPC 2.0, integer = hex string)

Endpoint: POST `http://127.0.0.1:18227/` (merchant) — semua modul di
satu endpoint, method di body. 1 CKB = 100.000.000 shannons.

```json
{"jsonrpc":"2.0","id":1,"method":"node_info","params":[]}

{"jsonrpc":"2.0","id":1,"method":"new_invoice","params":[
  {"amount":"0x5f5e100","currency":"Fibt",
   "description":"fiber spike e2e 1 CKB","expiry":"0xe10"}]}
// -> result.invoice_address "fibt1000000001pc…",
//    result.invoice.data.payment_hash "0x6553…"

{"jsonrpc":"2.0","id":1,"method":"get_invoice","params":[
  {"payment_hash":"0x655386cc1dee14863d86b24914667eea727cd0a6c19f11deef2b8c8df0da2bf5"}]}
// -> result.status: "Open" | "Paid" | …

{"jsonrpc":"2.0","id":1,"method":"send_payment","params":[
  {"invoice":"fibt1000000001pc…"}]}          // di node PAYER
// -> result.status "Created", lalu poll get_payment -> "Success"

{"jsonrpc":"2.0","id":1,"method":"open_channel","params":[
  {"pubkey":"03a7…","funding_amount":"0x174876e800","public":true}]}

{"jsonrpc":"2.0","id":1,"method":"list_channels","params":[{}]}
{"jsonrpc":"2.0","id":1,"method":"connect_peer","params":[
  {"address":"/ip4/127.0.0.1/tcp/18228/p2p/QmTQK…"}]}
```

`currency`: `Fibt` = testnet. Helper siap pakai: `spike/fiber_rpc.py`
(stdlib saja, bypass proxy untuk localhost).

## Resource (VM 1,5 CPU / 6 GB)

- fnn ~42–52 MB RSS per node saat jalan; dua node + relay nyaman.
- Data dir ~75 MB per node (termasuk backup otomatis fnn), biner 76 MB.
- Start node ~5–8 dtk sampai RPC menjawab (termasuk resolusi cell dep
  lewat relay). Channel open ~2 menit (menunggu konfirmasi testnet).
  Pembayaran direct-channel < 3 dtk (batas interval poll kita).
- Semua proses DIMATIKAN di akhir spike.

## Menyalakan lagi

```bash
python3 spike/ckb-rpc-relay.py &   # hanya perlu di VM ini
spike/start-node.sh node-a &
spike/start-node.sh node-b &
python3 spike/fiber_rpc.py 18227 node_info
```

`start-node.sh` membaca password dari `../.keys/password`, set
`NO_PROXY=127.0.0.1,localhost`, dan exec fnn dengan data dir `.keys/<node>`.

## Rekomendasi arsitektur produk bayar-per-invoice

1. **Backend tipis milik kita, RPC fnn tidak pernah terekspos.**
   Browser → API kita (Node/Python) → JSON-RPC `127.0.0.1:18227`.
   Docs resmi sendiri memperingatkan RPC fnn berbahaya bila dibuka ke
   mesin tak tepercaya. API kita yang memvalidasi nominal/produk,
   membuat invoice, menyimpan `payment_hash` ↔ order.
2. **Alur order:** `POST /orders` → backend `new_invoice`
   (amount hex shannons, `Fibt`, expiry pendek mis. 900–3600 dtk,
   description = id order) → kembalikan `invoice_address` (+ QR dari
   string itu). Frontend poll `GET /orders/:id` tiap 1–2 dtk; backend
   menjawab dari `get_invoice` (`Open`→`Paid`) dengan cache 1 dtk.
   Pembayaran direct terbukti <3 dtk, jadi polling sederhana cukup;
   pubsub WebSocket fnn ada tapi tidak perlu untuk MVP.
3. **Idempotensi/keamanan:** satu invoice per order; order hanya
   "lunas" bila `get_invoice.status == "Paid"` dari node kita sendiri
   (bukan klaim klien); expiry lewat → buat invoice baru, jangan pakai
   ulang; nominal selalu dari server.
4. **Likuiditas adalah masalah produk sebenarnya.** Merchant butuh
   inbound liquidity: dalam spike, payer yang membuka channel 1.000 CKB
   ke merchant. Untuk demo jujur: dua node kita sendiri (merchant +
   "customer wallet" B) dengan channel testnet yang sudah ada ini —
   tombol "Bayar (demo wallet testnet)" memanggil backend B
   `send_payment`. Itu pembayaran Fiber asli, yang disimulasikan hanya
   kepemilikan wallet pelanggan. Nyatakan persis begitu ke juri
   (pengumuman mewajibkan penjelasan working vs mocked).
5. **Mode hosted:** interface publik (statis) + video menunjukkan
   alur Fiber-connected lokal, sesuai aturan pengumuman. Bila backend
   ikut di-host, fnn harus jalan di server yang sama (bukan serverless
   stateless — fnn proses persisten dengan state channel di disk;
   backup data dir wajib, kehilangan state = kehilangan dana).
   Alternatif browser: `@nervosnetwork/fiber-js` 0.10.1 (WASM node di
   browser, IndexedDB) — belum diuji di spike ini, dan tetap butuh
   channel/likuiditas, jadi bukan jalan pintas MVP.
6. **Aset:** MVP CKB testnet saja. UDT/stablecoin (RUSD ada di whitelist
   config testnet, cWBTC untuk eksperimen) = roadmap, jangan klaim
   sudah jalan.

## Yang TIDAK terbukti / risiko tersisa

- P2P ke bootnode/public relay testnet dari VM ini (proxy) — belum
  dicoba; channel spike murni lokal dua node, tapi funding-nya asli
  on-chain testnet. Multi-hop, keysend, hold invoice, UDT, fiber-js
  WASM, hosted LSP: belum diuji.
- Channel publik kita diumumkan hanya ke peer lokal (bootnode kosong);
  node publik lain tidak akan menemukan rute ke kita dalam setup ini.
- RPC publik CKB testnet komunitas bisa tidak stabil (docs Nervos
  sendiri bilang begitu); relay curl menambah satu titik gagal lokal.
- fnn v0.10.1 masih aktif dikembangkan; format storage/RPC bisa berubah
  antar rilis — pin versi ini untuk hackathon.
- Reserve 100 CKB/sisi + auto-accept default membuat channel kecil
  tidak efisien; untuk demo testnet tidak masalah (faucet 10.000 CKB).
