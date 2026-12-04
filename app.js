'use strict';
const DB_NAME = "NewKhanMobileDB", DB_VERSION = 1;
const stores = ["products","customers","sales","purchases","expenses"];
let db;
const $ = id => document.getElementById(id);
function openDB() {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded = () => {
      const d=req.result;
      for (const name of stores) if(!d.objectStoreNames.contains(name))
        d.createObjectStore(name,{keyPath:"id",autoIncrement:true});
    };
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
function all(store) {
  return new Promise((resolve,reject)=>{
    const req=db.transaction(store).objectStore(store).getAll();
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
function add(store,value) {
  return new Promise((resolve,reject)=>{
    const req=db.transaction(store,"readwrite").objectStore(store).add({...value,createdAt:new Date().toISOString()});
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
async function refreshStats() {
  const [p,c]=await Promise.all([all("products"),all("customers")]);
  $("productCount").textContent=p.length;
  $("stockCount").textContent=p.reduce((n,x)=>n+(Number(x.qty)||0),0);
  $("customerCount").textContent=c.length;
}
const configs={
 products:{title:"Products & Stock",store:"products",fields:[["name","Product / Model"],["category","Category (Mobile / Accessory)"],["qty","Quantity","number"],["cost","Purchase rate (PKR)","number"],["price","Sale rate (PKR)","number"]],summary:x=>`${x.name} · Qty: ${x.qty} · Sale: PKR ${x.price||0}`},
 customers:{title:"Customers",store:"customers",fields:[["name","Customer name"],["phone","Mobile number"],["note","Address / Note"]],summary:x=>`${x.name} · ${x.phone||"No phone"}`},
 sales:{title:"Sales Entry",store:"sales",fields:[["customer","Customer name"],["description","Item / IMEI details"],["qty","Quantity","number"],["total","Total amount (PKR)","number"],["payment","Payment mode (Cash / Bank / Credit)"]],summary:x=>`${x.customer} · PKR ${x.total} · ${x.payment}`},
 purchases:{title:"Purchase Entry",store:"purchases",fields:[["supplier","Supplier name"],["description","Item / IMEI details"],["qty","Quantity","number"],["total","Total amount (PKR)","number"]],summary:x=>`${x.supplier} · PKR ${x.total}`},
 expenses:{title:"Expenses",store:"expenses",fields:[["title","Expense description"],["amount","Amount (PKR)","number"],["note","Remarks"]],summary:x=>`${x.title} · PKR ${x.amount}`}
};
async function show(view) {
  const area=$("workspace"); area.hidden=false; area.replaceChildren();
  if(view==="backup") {
    area.innerHTML='<h2>Backup & Restore</h2><p>Download a JSON backup of records stored on this device.</p><button class="primary" id="exportBackup">Download backup</button><div class="field"><label for="restoreFile">Restore from JSON backup</label><input id="restoreFile" type="file" accept="application/json"></div><button class="secondary" id="restoreBackup">Restore backup</button><p class="notice">Restore replaces the records currently stored in this app.</p>';
    $("exportBackup").onclick=exportBackup; $("restoreBackup").onclick=restoreBackup; return;
  }
  const cfg=configs[view]; if(!cfg)return;
  const heading=document.createElement("h2"); heading.textContent=cfg.title; area.append(heading);
  const form=document.createElement("form"); form.id="entryForm";
  cfg.fields.forEach(([key,label,type])=>{
    const wrap=document.createElement("div");wrap.className="field";
    const l=document.createElement("label");l.textContent=label;l.htmlFor="f_"+key;
    const input=document.createElement("input");input.id="f_"+key;input.name=key;input.type=type||"text";input.required=key!=="note";
    wrap.append(l,input);form.append(wrap);
  });
  const submit=document.createElement("button");submit.className="primary";submit.textContent="Save record";form.append(submit);area.append(form);
  const list=document.createElement("div");area.append(list);
  form.onsubmit=async e=>{
    e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
    for(const k in data)if(form.elements[k].type==="number")data[k]=Number(data[k]);
    await add(cfg.store,data);form.reset();await renderList();await refreshStats();
  };
  async function renderList(){
    const items=(await all(cfg.store)).reverse();list.replaceChildren();
    if(!items.length){list.textContent="No records added yet.";return;}
    for(const item of items){const row=document.createElement("div");row.className="record";row.textContent=cfg.summary(item);list.append(row);}
  }
  await renderList();
}
async function exportBackup(){
  const data={app:"New Khan Mobile",version:1,exportedAt:new Date().toISOString(),records:{}};
  for(const s of stores)data.records[s]=await all(s);
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="new-khan-mobile-backup.json";a.click();URL.revokeObjectURL(url);
}
async function restoreBackup(){
  const file=$("restoreFile").files[0];if(!file){alert("Please select a backup file first.");return;}
  if(!confirm("Restore backup? Existing records will be replaced."))return;
  try{
    const data=JSON.parse(await file.text());if(!data.records)throw new Error("Invalid backup file");
    for(const s of stores){
      await new Promise((resolve,reject)=>{const tx=db.transaction(s,"readwrite");tx.objectStore(s).clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
      for(const item of (data.records[s]||[]))await new Promise((resolve,reject)=>{
        const tx=db.transaction(s,"readwrite");tx.objectStore(s).put(item);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
      });
    }
    await refreshStats();alert("Backup restored successfully.");
  }catch(e){alert("Restore failed: "+e.message);}
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
function updateConnection(){ $("connection").textContent=navigator.onLine?"Ready · Offline capable":"Offline"; }
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);updateConnection();
(async()=>{
  try{
    db=await openDB();await refreshStats();
    if("serviceWorker" in navigator && location.protocol.startsWith("http"))
      navigator.serviceWorker.register("./sw.js").catch(console.error);
  }catch(e){console.error(e);alert("Local database could not start in this browser.");}
})();
