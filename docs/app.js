"use strict";
const T = {
en:{order:"Print",shop:"Shop dashboard",how:"How it works",eyebrow:"One campus copy shop · Purwakarta, Indonesia",
h1:'Upload from your dorm. <span class="hl">Pay per page.</span> Come only to pick it up.',
lede:"CetakDulu means \u201cprint it first\u201d in Indonesian. The server counts the pages in your PDF, quotes an exact price, and issues a real Fiber Network invoice on CKB testnet. Your order enters the shop queue only after our own merchant node reports the invoice Paid.",
s1:"Upload one PDF — pages are counted on the server, not typed in.",s2:"Black-and-white or colour, copies, exact rupiah reference price.",s3:"Pay the Fiber testnet invoice; get a queue number and pickup code.",s4:"The shop prints it. Show your code at the counter.",
upload:"Your PDF",drop:"Choose a PDF (max 20 MB)",counted:"pages counted in your browser",colour:"Print",bw:"Black & white",col:"Colour",
copies:"Copies",name:"Pickup name",namePh:"e.g. Agit — Teknik Informatika",create:"Create order & Fiber invoice",
rate:"Demo conversion, declared: Rp10,000 = 1 testnet CKB. This is an arbitrary fixed demo rate, not a market exchange rate. Page prices use a 2023 Printbox benchmark (Rp500 B/W, Rp1,000 colour, Rp500 service), not a 2026 local survey.",
offline:"Fiber node offline — you can still upload and see an exact quote, but no order or invoice can be created until the nodes are running. Nothing here pretends to be paid.",
sim:"HOSTED SIMULATION — this public page has no server and no Fiber node. Your PDF is counted in your own browser and never uploaded; invoices and payments here are simulated and labelled SIMULATED. The real Fiber CKB testnet payment (self-run fnn nodes, on-chain channel, Paid in under a second) is shown in the demo video and in the GitHub repository evidence.",
online:"Fiber testnet online",off:"Fiber offline",pay:"Pay the invoice",demoPay:"Pay with the demo wallet",
demoNote:"Honest label: the \u201cdemo wallet\u201d is this demo's own second Fiber testnet node (Node B), with a real testnet channel to the shop node. Clicking it sends a real Fiber testnet payment — but it is not your wallet, and no real money moves. You may also copy the fibt1 invoice into any Fiber testnet wallet that can route to this shop.",
waiting:"Waiting for the merchant node to report Paid… (polling every 1.5 s)",paid:"Paid — you are in the queue",
queue:"Queue number",code:"Pickup code",showCode:"Show this code at the counter. Keep it private.",
statuses:{awaiting_payment:"Awaiting payment",queued:"Paid · in queue",printing:"Printing",ready:"Ready for pickup",completed:"Completed",expired:"Expired"},
next:{queued:"Start printing",printing:"Mark ready",ready:"Mark completed"},
shopH:"Shop dashboard",pin:"Merchant PIN",pinNote:"Demo PIN is demo1234 unless CETAKDULU_MERCHANT_PIN is set. Change it before any real deployment.",enter:"Open dashboard",
orders:"Orders",paidOrders:"Paid orders",pagesPrinted:"Pages to print (paid)",received:"Testnet CKB received",notRevenue:"Testnet totals only — this is not real revenue.",
download:"Download PDF",verify:"Verify code",noOrders:"No orders yet. Place one from the Print tab.",
howH:"How it works — and what is honest about this demo",
foot:"CetakDulu · Fiber Network Product Hackathon · hosted simulation: everything stays in your browser (localStorage), no PDF is uploaded. Real product: CKB testnet only.",
total:"Total",service:"Service fee",invoiceAmt:"Fiber invoice",expires:"Invoice expires",copy:"Copy invoice",copied:"Copied",
real:"Real in this demo",realL:["PDF page counting on the server (including compressed object streams), exact per-page pricing.","A self-run Fiber merchant node (fnn v0.10.1) issues fibt1 invoices; a second node pays them over a real CKB testnet payment channel whose funding transaction is on-chain.","An order becomes paid only when the merchant node's get_invoice returns Paid. The browser never talks to fnn RPC directly.","Queue, pickup codes, merchant status flow, file release only after payment, deletion on completion."],
simL:"Simulated or limited",simItems:["The customer wallet: the demo pays from its own second testnet node, because there is no shared public LSP and visitors have no channel to this shop.","The Rp10,000 = 1 CKB conversion is an arbitrary declared demo rate. Page prices are a 2023 benchmark, not a local 2026 survey.","One shop, one PDF per order, no printer integration, no notifications, no delivery.","Simulation mode exists only when a server operator explicitly enables it, and it labels every invoice SIMULATED. Offline never silently becomes simulated."],
whyH:"Why Fiber, not QRIS?",why:"For paying a commercial print shop in Indonesia today, QRIS is the legal, widespread choice — and for a normal print ticket its merchant fee can be 0%. CetakDulu does not claim Fiber replaces QRIS tomorrow. This demo tests whether a programmable micropayment rail — per-page invoices, off-chain channel payments, multi-hop routing and Fiber-supported assets — can deliver a complete order-ahead experience. Commercial crypto payment for services in Indonesia is blocked by the rupiah rules as we understand them, so any commercial path needs Indonesian legal advice first. That is an open question, not a roadmap promise.",
archH:"Architecture",arch:"Browser → thin Node.js backend → fnn JSON-RPC on localhost (merchant 18227, demo payer 18237). Amounts are computed server-side in integer shannons. One invoice per order, 15-minute expiry, polling every 1.5 seconds. Orders persist in a local JSON file; keys and uploads never enter git.",
verifyOk:"Code matches this order.",verifyBad:"Code does not match.",enterCode:"Enter the customer's pickup code:"},
id:{order:"Cetak",shop:"Dashboard toko",how:"Cara kerja",eyebrow:"Satu toko fotokopi kampus · Purwakarta, Indonesia",
h1:'Unggah dari kos. <span class="hl">Bayar per halaman.</span> Datang hanya untuk mengambil.',
lede:"Server menghitung halaman PDF-mu, memberi harga pasti, lalu menerbitkan invoice Fiber Network asli di CKB testnet. Pesanan masuk antrean toko hanya setelah node merchant kami melaporkan invoice Paid.",
s1:"Unggah satu PDF — halaman dihitung server, bukan diketik.",s2:"Hitam-putih atau warna, jumlah salinan, harga referensi rupiah yang pasti.",s3:"Bayar invoice Fiber testnet; dapat nomor antrean + kode ambil.",s4:"Toko mencetak. Tunjukkan kode di konter.",
upload:"PDF kamu",drop:"Pilih PDF (maks 20 MB)",counted:"halaman dihitung di browser kamu",colour:"Cetak",bw:"Hitam-putih",col:"Warna",
copies:"Salinan",name:"Nama pengambilan",namePh:"mis. Agit — Teknik Informatika",create:"Buat pesanan & invoice Fiber",
rate:"Konversi demo yang dinyatakan: Rp10.000 = 1 CKB testnet. Ini kurs demo tetap yang arbitrer, bukan kurs pasar. Harga halaman memakai patokan Printbox 2023 (Rp500 hitam-putih, Rp1.000 warna, Rp500 layanan), bukan survei lokal 2026.",
offline:"Node Fiber offline — kamu tetap bisa unggah dan lihat harga pasti, tapi pesanan/invoice tidak bisa dibuat sampai node jalan. Tidak ada yang pura-pura terbayar.",
sim:"SIMULASI TERHOSTING — halaman publik ini tanpa server dan tanpa node Fiber. PDF kamu dihitung di browser sendiri dan tidak pernah diunggah; invoice dan pembayaran di sini simulasi dan dilabeli SIMULATED. Pembayaran Fiber CKB testnet asli ditunjukkan di video demo dan bukti di repo GitHub.",
online:"Fiber testnet online",off:"Fiber offline",pay:"Bayar invoice",demoPay:"Bayar dengan demo wallet",
demoNote:"Label jujur: \u201cdemo wallet\u201d adalah node Fiber testnet kedua milik demo ini sendiri (Node B), dengan channel testnet asli ke node toko. Kliknya mengirim pembayaran Fiber testnet sungguhan — tapi itu bukan wallet kamu, dan tidak ada uang asli bergerak. Invoice fibt1 juga bisa disalin ke wallet Fiber testnet mana pun yang bisa merute ke toko ini.",
waiting:"Menunggu node merchant melaporkan Paid… (polling tiap 1,5 dtk)",paid:"Terbayar — kamu masuk antrean",
queue:"Nomor antrean",code:"Kode ambil",showCode:"Tunjukkan kode ini di konter. Jaga kerahasiaannya.",
statuses:{awaiting_payment:"Menunggu pembayaran",queued:"Terbayar · antre",printing:"Dicetak",ready:"Siap diambil",completed:"Selesai",expired:"Kedaluwarsa"},
next:{queued:"Mulai cetak",printing:"Tandai siap",ready:"Tandai selesai"},
shopH:"Dashboard toko",pin:"PIN merchant",pinNote:"PIN demo demo1234 kecuali CETAKDULU_MERCHANT_PIN diset. Ganti sebelum deployment nyata.",enter:"Buka dashboard",
orders:"Pesanan",paidOrders:"Pesanan terbayar",pagesPrinted:"Halaman dicetak (terbayar)",received:"CKB testnet diterima",notRevenue:"Total testnet saja — ini bukan pendapatan nyata.",
download:"Unduh PDF",verify:"Verifikasi kode",noOrders:"Belum ada pesanan. Buat dari tab Cetak.",
howH:"Cara kerja — dan kejujuran demo ini",
foot:"CetakDulu · Fiber Network Product Hackathon · simulasi terhosting: semua tetap di browser kamu, tidak ada PDF diunggah. Produk aslinya CKB testnet saja.",
total:"Total",service:"Biaya layanan",invoiceAmt:"Invoice Fiber",expires:"Invoice kedaluwarsa",copy:"Salin invoice",copied:"Tersalin",
real:"Nyata di demo ini",realL:["Penghitungan halaman PDF di server (termasuk object stream terkompresi), harga per halaman yang pasti.","Node merchant Fiber yang dijalankan sendiri (fnn v0.10.1) menerbitkan invoice fibt1; node kedua membayar lewat channel CKB testnet asli yang transaksi funding-nya on-chain.","Pesanan terbayar hanya bila get_invoice node merchant bilang Paid. Browser tidak pernah bicara langsung ke RPC fnn.","Antrean, kode ambil, alur status merchant, file hanya dilepas setelah bayar, dihapus saat selesai."],
simL:"Disimulasikan atau terbatas",simItems:["Wallet pelanggan: demo membayar dari node testnet keduanya sendiri, karena tidak ada shared public LSP dan pengunjung tidak punya channel ke toko ini.","Konversi Rp10.000 = 1 CKB adalah kurs demo arbitrer yang dinyatakan. Harga halaman patokan 2023, bukan survei lokal 2026.","Satu toko, satu PDF per pesanan, tanpa integrasi printer, notifikasi, atau pengantaran.","Mode simulasi hanya ada bila operator server mengaktifkannya eksplisit, dan melabeli tiap invoice SIMULATED. Offline tidak pernah diam-diam jadi simulasi."],
whyH:"Kenapa Fiber, bukan QRIS?",why:"Untuk membayar toko cetak komersial di Indonesia hari ini, QRIS adalah pilihan yang sah dan tersebar luas — dan untuk tiket cetak biasa MDR-nya bisa 0%. CetakDulu tidak mengklaim Fiber menggantikan QRIS besok. Demo ini menguji apakah rel micropayment terprogram dapat memberi pengalaman pesan-dulu yang lengkap. Pembayaran kripto komersial untuk jasa di Indonesia terhalang aturan rupiah sejauh yang kami pahami, jadi jalur komersial apa pun butuh nasihat hukum Indonesia dulu. Itu pertanyaan terbuka, bukan janji roadmap.",
archH:"Arsitektur",arch:"Browser → backend Node.js tipis → JSON-RPC fnn di localhost (merchant 18227, demo payer 18237). Nominal dihitung server dalam shannon integer. Satu invoice per pesanan, kedaluwarsa 15 menit, polling tiap 1,5 detik. Pesanan persisten di file JSON lokal; kunci dan unggahan tidak masuk git.",
verifyOk:"Kode cocok dengan pesanan ini.",verifyBad:"Kode tidak cocok.",enterCode:"Masukkan kode ambil pelanggan:"}};
let lang = localStorage.getItem("cd-lang") || "en", view = "order", cfg = null, up = null, color = false, poll = null, pin = "local-simulation";
const $ = (s) => document.querySelector(s), t = () => T[lang];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rp = (n) => "Rp" + Number(n).toLocaleString(lang === "id" ? "id-ID" : "en-US");
async function api(path, opts = {}) { return window.simApi(path, opts); } // hosted static simulation, see sim.js
function stopPoll(){ if(poll) clearInterval(poll); poll=null; }

async function boot(){ cfg = await api("/api/config"); render(); setInterval(async()=>{ try{cfg.fiber=await api("/api/fiber"); pill();}catch{} },8000); }
function pill(){ const p=$("#fiber-pill"); const f=cfg.fiber;
  p.textContent = cfg.simulation ? "SIMULATION" : f.online ? "● "+t().online+(f.version?" · fnn "+f.version:"") : "○ "+t().off;
  p.className = "pill " + (f.online && !cfg.simulation ? "on" : "off"); }
function render(){ stopPoll(); pill(); $("#lang").textContent = lang==="en" ? "Bahasa Indonesia" : "English"; $("#foot").textContent=t().foot;
  $("#nav").innerHTML = ["order","shop","how"].map(v=>`<button data-v="${v}" class="${view===v?"on":""}">${t()[v]}</button>`).join("");
  document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{view=b.dataset.v;render();});
  ({order:viewOrder, shop:viewShop, how:viewHow})[view](); }

function quoteHtml(){
  if(!up) return "";
  const copies = Math.min(20, Math.max(1, Number($("#copies")?.value)||1));
  const per = color?cfg.pricing.colorIdrPerPage:cfg.pricing.bwIdrPerPage;
  const print = up.pages*copies*per, total = print+cfg.pricing.serviceFeeIdr;
  const ckb = (total/cfg.pricing.demoIdrPerCkb).toFixed(8).replace(/0+$/,"").replace(/\.$/,"");
  return `<div class="row"><span>${up.pages} × ${copies} × ${rp(per)}</span><b>${rp(print)}</b></div>
  <div class="row"><span>${t().service}</span><b>${rp(cfg.pricing.serviceFeeIdr)}</b></div>
  <div class="row total"><span>${t().total}</span><span>${rp(total)}</span></div>
  <div class="row"><span>${t().invoiceAmt}</span><b>${ckb} CKB (testnet)</b></div><p class="small">${t().rate}</p>`;
}
function viewOrder(){
  $("#app").innerHTML = `<section class="hero"><div>
    <div class="eyebrow">${t().eyebrow}</div><h1>${t().h1}</h1><p class="lede">${t().lede}</p>
    <div class="steps">${[t().s1,t().s2,t().s3,t().s4].map((s,i)=>`<div class="step"><b>${i+1}</b><span>${s}</span></div>`).join("")}</div>
    ${cfg.simulation?`<div class="note bad">${t().sim}</div>`:cfg.fiber.online?`<div class="note good">${t().online}${cfg.fiber.channel?` · channel <span class="mono" style="padding:2px 5px">${esc(cfg.fiber.channel.id.slice(0,18))}…</span> ChannelReady`:""}</div>`:`<div class="note">${t().offline}</div>`}
  </div><div class="card">
    <label>${t().upload}</label>
    <div class="drop" id="drop">${up?`<b>${esc(up.filename)}</b><br><span class="big">${up.pages}</span> ${t().counted}`:t().drop}</div>
    <input type="file" id="file" accept="application/pdf,.pdf" hidden><button class="btn" id="sample" type="button">${lang==="id"?"Coba PDF contoh 7 halaman":"Try a sample 7-page PDF"}</button>
    <label>${t().colour}</label><div class="seg">
      <button type="button" id="bw" class="${!color?"on":""}">${t().bw}<small>${rp(cfg.pricing.bwIdrPerPage)} / page</small></button>
      <button type="button" id="col" class="${color?"on":""}">${t().col}<small>${rp(cfg.pricing.colorIdrPerPage)} / page</small></button></div>
    <label>${t().copies}</label><input id="copies" type="number" min="1" max="20" value="1">
    <label>${t().name}</label><input id="name" maxlength="40" placeholder="${t().namePh}">
    <div id="quote" style="margin-top:14px">${quoteHtml()}</div><div id="err"></div>
    <button class="cta" id="create" ${!up||(!cfg.fiber.online&&!cfg.simulation)?"disabled":""}>${t().create}</button>
  </div></section>`;
  const refresh=()=>{ $("#quote").innerHTML=quoteHtml(); $("#bw").className=!color?"on":""; $("#col").className=color?"on":""; };
  $("#drop").onclick=()=>$("#file").click();
  $("#sample").onclick=async()=>{ try{ const fd=new FormData(); fd.append("file",window.samplePdf(),"laporan-praktikum.pdf"); up=await api("/api/quote",{method:"POST",body:fd}); viewOrder(); }catch(err){ $("#err").innerHTML=`<div class="note bad">${esc(err.message)}</div>`; } };
  $("#bw").onclick=()=>{color=false;refresh();}; $("#col").onclick=()=>{color=true;refresh();};
  $("#copies").oninput=refresh;
  $("#file").onchange=async(e)=>{ const f=e.target.files[0]; if(!f)return;
    const fd=new FormData(); fd.append("file",f);
    try{ up=await api("/api/quote",{method:"POST",body:fd}); viewOrder(); }
    catch(err){ $("#err").innerHTML=`<div class="note bad">${esc(err.message)}</div>`; } };
  $("#create").onclick=async()=>{ $("#create").disabled=true;
    try{ const r=await api("/api/orders",{method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({uploadId:up.uploadId,color,copies:Number($("#copies").value)||1,nickname:$("#name").value})});
      localStorage.setItem("cd-order",JSON.stringify({id:r.order.id,token:r.customerToken})); up=null; viewPay(r.order,r.qr,r.customerToken);
    }catch(err){ $("#err").innerHTML=`<div class="note bad">${esc(err.message)}</div>`; $("#create").disabled=false; } };
}
function timeline(o){ const seq=["awaiting_payment","queued","printing","ready","completed"]; const i=seq.indexOf(o.status);
  return `<div class="timeline">${seq.map((s,j)=>`<div class="${j<=i?"done":""}">${t().statuses[s]}</div>`).join("")}</div>`; }
function viewPay(o,qr,token){
  stopPoll();
  const paid = !!o.paidAt;
  $("#app").innerHTML = `<div style="max-width:680px;margin:0 auto"><div class="eyebrow">CetakDulu · ${esc(o.id)}</div>
  <h2 style="font-size:34px">${paid?t().paid:t().pay}</h2>${timeline(o)}
  <div class="card">
    <div class="row"><span><b>${esc(o.filename)}</b><br><span class="small">${o.pages} pages × ${o.copies} · ${o.color?t().col:t().bw} · ${esc(o.nickname)}</span></span><b>${rp(o.totalIdr)}</b></div>
    <div class="row"><span>${t().invoiceAmt}</span><b>${o.ckb} CKB ${o.paymentMode==="simulation"?"(SIMULATED)":"(testnet)"}</b></div>
    <div class="row"><span>Status</span><span class="badge ${paid?"ok":"warn"}">${t().statuses[o.status]||o.status} · invoice ${esc(o.invoiceStatus||"")}</span></div>
    ${paid?`<div class="grid" style="margin-top:18px"><div><div class="small">${t().queue}</div><div class="big">#${o.queueNumber}</div></div>
      <div><div class="small">${t().code}</div><div class="code">${esc(o.pickupCode)}</div></div></div><p class="small">${t().showCode}</p>
      ${o.paymentHash?`<p class="small">payment_hash</p><div class="mono">${esc(o.paymentHash)}</div>`:""}
      ${o.demoPayment?`<p class="small">Fiber payment: ${esc(o.demoPayment.status)}${o.demoPayment.feeShannons!==null&&o.demoPayment.feeShannons!==undefined?` · fee ${o.demoPayment.feeShannons} shannons`:""}</p>`:""}`
    : o.status==="expired" ? `<div class="note bad">${t().statuses.expired}</div>` : `
      ${qr?`<img class="qr" alt="Fiber invoice QR" src="${qr}">`:""}
      <div class="mono">${esc(o.invoiceAddress)}</div>
      <p class="small">${t().expires}: ${new Date(o.expiresAt).toLocaleTimeString()} · ${t().waiting}</p>
      <button class="btn" id="copy">${t().copy}</button>
      <div class="note">${o.paymentMode==="simulation"?t().sim:t().demoNote}</div><div id="err"></div>
      <button class="cta teal" id="demopay">${t().demoPay}${o.paymentMode==="simulation"?" (SIMULATED)":""}</button>`}
  </div></div>`;
  const cp=$("#copy"); if(cp) cp.onclick=async()=>{await navigator.clipboard.writeText(o.invoiceAddress);cp.textContent=t().copied;};
  const dp=$("#demopay"); if(dp) dp.onclick=async()=>{ dp.disabled=true; dp.textContent="…";
    try{ const r=await api(`/api/orders/${o.id}/demo-pay`,{method:"POST",headers:{"x-customer-token":token}}); viewPay(r.order,null,token); }
    catch(e){ $("#err").innerHTML=`<div class="note bad">${esc(e.message)}</div>`; dp.disabled=false; dp.textContent=t().demoPay; } };
  if(!["completed","expired"].includes(o.status)) poll=setInterval(async()=>{
    try{ const r=await api(`/api/orders/${o.id}`,{headers:{"x-customer-token":token}});
      if(r.order.status!==o.status) viewPay(r.order,r.qr,token); }catch{} },1500);
}
async function viewShop(){
  if(!pin){ $("#app").innerHTML=`<div style="max-width:440px;margin:30px auto" class="card"><h2>${t().shopH}</h2>
    <label>${t().pin}</label><input id="pin" type="password"><p class="small">${t().pinNote}</p><div id="err"></div>
    <button class="cta" id="enter">${t().enter}</button></div>`;
    $("#enter").onclick=()=>{pin=$("#pin").value;sessionStorage.setItem("cd-pin",pin);viewShop();}; return; }
  let d; try{ d=await api("/api/merchant/orders",{headers:{"x-merchant-pin":pin}}); }
  catch(e){ pin=""; sessionStorage.removeItem("cd-pin"); viewShop(); return; }
  const s=d.summary;
  $("#app").innerHTML=`<div class="eyebrow">CetakDulu</div><h2 style="font-size:34px">${t().shopH}</h2>
  <div class="grid">
    <div class="card"><div class="small">${t().paidOrders}</div><div class="big">${s.paidOrders}</div></div>
    <div class="card"><div class="small">${t().pagesPrinted}</div><div class="big">${s.pagesPrinted}</div></div>
    <div class="card"><div class="small">${t().received}</div><div class="big">${s.testnetCkbReceived}</div><div class="small">${t().notRevenue}${s.simulatedOrders?` · ${s.simulatedOrders} simulated`:""}</div></div>
  </div><h2 style="margin-top:28px">${t().orders}</h2>
  ${d.orders.length?`<div class="card" style="overflow-x:auto"><table><tr><th>#</th><th>Order</th><th>Status</th><th>Amount</th><th></th></tr>
  ${d.orders.map(o=>`<tr><td>${o.queueNumber?"#"+o.queueNumber:"—"}</td>
    <td><b>${esc(o.filename)}</b><br><span class="small">${esc(o.nickname)} · ${o.pages}p × ${o.copies} · ${o.color?t().col:t().bw}<br>${new Date(o.createdAt).toLocaleString()} · ${esc(o.id)}${o.paymentHash?`<br>${esc(o.paymentHash.slice(0,20))}…`:""}</span></td>
    <td><span class="badge ${o.paidAt?"ok":"warn"}">${t().statuses[o.status]||o.status}</span><br><span class="small">${o.paymentMode}</span></td>
    <td>${rp(o.totalIdr)}<br><span class="small">${o.ckb} CKB</span></td>
    <td>${o.paidAt&&!o.fileDeletedAt?`<button class="btn" data-dl="${o.id}">${t().download}</button>`:""}
    ${t().next[o.status]?`<button class="btn primary" data-next="${o.id}" data-to="${{queued:"printing",printing:"ready",ready:"completed"}[o.status]}">${t().next[o.status]}</button>`:""}
    ${o.hasPickupCode?`<button class="btn" data-verify="${o.id}">${t().verify}</button>`:""}</td></tr>`).join("")}</table></div>`
  :`<div class="card">${t().noOrders}</div>`}<div id="msg"></div>`;
  document.querySelectorAll("[data-next]").forEach(b=>b.onclick=async()=>{await api(`/api/merchant/orders/${b.dataset.next}/status`,{method:"POST",headers:{"content-type":"application/json","x-merchant-pin":pin},body:JSON.stringify({status:b.dataset.to})});viewShop();});
  document.querySelectorAll("[data-verify]").forEach(b=>b.onclick=async()=>{ const code=prompt(t().enterCode); if(!code)return;
    const r=await api(`/api/merchant/orders/${b.dataset.verify}/verify`,{method:"POST",headers:{"content-type":"application/json","x-merchant-pin":pin},body:JSON.stringify({code})});
    $("#msg").innerHTML=`<div class="note ${r.ok?"good":"bad"}">${r.ok?t().verifyOk:t().verifyBad}</div>`; });
  document.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>{ const blob=window.simFile(b.dataset.dl); if(!blob){alert("PDF bytes live only in this tab\u2019s memory in the simulation; re-upload to download.");return;} const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`cetakdulu-${b.dataset.dl}.pdf`; a.click(); });
}
function viewHow(){
  $("#app").innerHTML=`<div style="max-width:820px"><div class="eyebrow">CetakDulu</div><h2 style="font-size:36px">${t().howH}</h2>
  <div class="grid"><div class="card"><h2>${t().real}</h2><ul>${t().realL.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <div class="card"><h2>${t().simL}</h2><ul>${t().simItems.map(x=>`<li>${x}</li>`).join("")}</ul></div></div>
  <div class="card" style="margin-top:16px"><h2>${t().whyH}</h2><p>${t().why}</p></div>
  <div class="card" style="margin-top:16px"><h2>${t().archH}</h2><p>${t().arch}</p><p class="small">${t().rate}</p></div></div>`;
}
$("#lang").onclick=()=>{lang=lang==="en"?"id":"en";localStorage.setItem("cd-lang",lang);render();};
$("#brand").onclick=(e)=>{e.preventDefault();view="order";render();};
boot();
