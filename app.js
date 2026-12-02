const DBKEY="maint_tracker_v1";
const defaults={types:[],locations:[],equipment:[],parts:[],assignments:[],tasks:[],pin:"1234"};
let db, currentEquipment=null, deferredInstall=null;
const $=id=>document.getElementById(id);
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function save(){localStorage.setItem(DBKEY,JSON.stringify(db))}
function load(){try{db={...structuredClone(defaults),...JSON.parse(localStorage.getItem(DBKEY)||"{}")}}catch{db=structuredClone(defaults)}}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2300)}
function show(view){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$(view).classList.add("active");document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render()}
function modal(title,html,onReady){$("modalTitle").textContent=title;$("modalBody").innerHTML=html;$("modal").classList.remove("hidden");if(onReady)onReady()}
function closeModal(){$("modal").classList.add("hidden")}
function options(items,selected="",placeholder="Select…"){return `<option value="">${placeholder}</option>`+items.map(x=>`<option value="${esc(x.id)}" ${x.id===selected?"selected":""}>${esc(x.name)}</option>`).join("")}
function equipmentType(id){return db.types.find(x=>x.id===id)?.name||"Unknown type"}
function locationName(id){return db.locations.find(x=>x.id===id)?.name||"Unassigned"}
function render(){
 $("statEquipment").textContent=db.equipment.length;$("statTypes").textContent=db.types.length;$("statTasks").textContent=db.tasks.length;
 ["homeLocation","equipmentLocation"].forEach(id=>{let el=$(id),v=el.value;el.innerHTML='<option value="">All locations</option>'+db.locations.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("");el.value=v});
 renderEquipment();renderParts();renderSettings();if(currentEquipment&&$("detail").classList.contains("active"))renderDetail();
}
function card(e){return `<div class="equipment-card" data-open="${e.id}"><div><strong>${esc(e.model)} ${e.serial?`· ${esc(e.serial)}`:""}</strong><small>${esc(equipmentType(e.typeId))} · ${esc(locationName(e.locationId))}</small></div><span class="pill">${esc(e.status||"Active")}</span></div>`}
function renderEquipment(){
 const q=$("equipmentSearch").value.toLowerCase(),loc=$("equipmentLocation").value;
 const list=db.equipment.filter(e=>(!loc||e.locationId===loc)&&[e.model,e.serial,equipmentType(e.typeId)].join(" ").toLowerCase().includes(q));
 $("equipmentList").innerHTML=list.length?list.map(card).join(""):'<div class="empty">No equipment found. Add your first equipment item.</div>';
 const hq=$("homeSearch").value.toLowerCase(),hl=$("homeLocation").value;
 const home=db.equipment.filter(e=>(!hl||e.locationId===hl)&&[e.model,e.serial,equipmentType(e.typeId)].join(" ").toLowerCase().includes(hq));
 $("homeEquipment").innerHTML=home.length?home.slice(0,8).map(card).join(""):'<div class="empty">No matching equipment.</div>';
 document.querySelectorAll("[data-open]").forEach(el=>el.onclick=()=>openDetail(el.dataset.open));
}
function renderParts(){
 $("partsList").innerHTML=db.parts.length?db.parts.map(p=>`<div class="stack-card"><div><strong>${esc(p.number)} — ${esc(p.description)}</strong><small>${esc(p.categories.join(", ")||"No categories")}</small></div><button class="small secondary" data-edit-part="${p.id}">Edit</button></div>`).join(""):'<div class="empty">No parts added yet.</div>';
 document.querySelectorAll("[data-edit-part]").forEach(b=>b.onclick=()=>partForm(b.dataset.editPart));
}
function renderSettings(){
 $("typesList").innerHTML=db.types.length?db.types.map(t=>{let ids=db.assignments.filter(a=>a.typeId===t.id).map(a=>a.partId),names=ids.map(id=>db.parts.find(p=>p.id===id)?.number).filter(Boolean);return `<div class="stack-card"><div><strong>${esc(t.name)}</strong><small>${names.length?esc(names.join(", ")):"No parts assigned"}</small></div><button class="small secondary" data-edit-type="${t.id}">Configure</button></div>`}).join(""):'<div class="empty">Create an equipment type to get started.</div>';
 $("locationsList").innerHTML=db.locations.length?db.locations.map(l=>`<div class="stack-card"><strong>${esc(l.name)}</strong><button class="small secondary" data-rename-location="${l.id}">Rename</button></div>`).join(""):'<div class="empty">No locations added.</div>';
 document.querySelectorAll("[data-edit-type]").forEach(b=>b.onclick=()=>typeForm(b.dataset.editType));
 document.querySelectorAll("[data-rename-location]").forEach(b=>b.onclick=()=>locationForm(b.dataset.renameLocation));
}
function equipmentForm(){
 if(!db.types.length){toast("Create an equipment type in Settings first.");show("settings");return}
 modal("Add equipment",`<form id="equipmentForm"><div class="form-grid">
 <label>Equipment type<select name="typeId" required>${options(db.types)}</select></label>
 <label>Model / equipment name<input name="model" required placeholder="e.g. HC28"></label>
 <label>Serial number<input name="serial" placeholder="Serial number"></label>
 <label>Location<select name="locationId">${options(db.locations,"","Select location")}</select></label>
 <label class="field-full">Description / identifying details<textarea name="description" placeholder="Optional details"></textarea></label>
 </div><p class="hint">After saving, these original equipment details are locked. Administrator access is required for changes.</p><div class="form-actions"><button type="button" class="secondary" id="cancelForm">Cancel</button><button class="primary">Save equipment</button></div></form>`);
 $("cancelForm").onclick=closeModal;
 $("equipmentForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);db.equipment.push({id:uid(),typeId:f.get("typeId"),model:f.get("model").trim(),serial:f.get("serial").trim(),locationId:f.get("locationId"),description:f.get("description").trim(),status:"Active",createdAt:new Date().toISOString()});save();closeModal();render();toast("Equipment registered and locked.")};
}
function admin(){return new Promise(resolve=>{modal("Administrator access",`<form id="pinForm"><label>Administrator PIN<input name="pin" type="password" inputmode="numeric" required autofocus></label><div class="form-actions"><button type="button" id="pinCancel" class="secondary">Cancel</button><button class="primary">Continue</button></div></form>`);$("pinCancel").onclick=()=>{closeModal();resolve(false)};$("pinForm").onsubmit=e=>{e.preventDefault();let ok=new FormData(e.target).get("pin")===db.pin;closeModal();if(!ok)toast("Incorrect PIN.");resolve(ok)}})}
async function editEquipment(id){if(!await admin())return;let e=db.equipment.find(x=>x.id===id);if(!e)return;
 modal("Edit registered equipment",`<form id="editEq"><div class="form-grid"><label>Equipment type<select name="typeId">${options(db.types,e.typeId)}</select></label><label>Model<input name="model" required value="${esc(e.model)}"></label><label>Serial number<input name="serial" value="${esc(e.serial)}"></label><label>Location<select name="locationId">${options(db.locations,e.locationId,"Select location")}</select></label><label class="field-full">Description<textarea name="description">${esc(e.description)}</textarea></label><label>Status<select name="status"><option ${e.status==="Active"?"selected":""}>Active</option><option ${e.status==="Inactive"?"selected":""}>Inactive</option></select></label></div><div class="form-actions"><button type="button" id="cancelEdit" class="secondary">Cancel</button><button class="primary">Save changes</button></div></form>`);
 $("cancelEdit").onclick=closeModal;$("editEq").onsubmit=ev=>{ev.preventDefault();let f=new FormData(ev.target);Object.assign(e,{typeId:f.get("typeId"),model:f.get("model").trim(),serial:f.get("serial").trim(),locationId:f.get("locationId"),description:f.get("description").trim(),status:f.get("status")});save();closeModal();renderDetail();toast("Equipment updated.")};
}
function openDetail(id){currentEquipment=id;show("detail")}
function renderDetail(){
 let e=db.equipment.find(x=>x.id===currentEquipment);if(!e){show("equipment");return}
 let tasks=db.tasks.filter(t=>t.equipmentId===e.id).sort((a,b)=>b.date.localeCompare(a.date));
 $("equipmentDetail").innerHTML=`<div class="detail-top"><span class="eyebrow">EQUIPMENT RECORD</span><h1>${esc(e.model)}</h1><p>${esc(equipmentType(e.typeId))} · ${esc(e.serial||"No serial recorded")}</p><div class="detail-actions"><button class="secondary" id="addTask">＋ Add maintenance task</button><button class="ghost" id="editEquipment">Admin edit</button></div></div>
 <div class="detail-meta"><div class="meta"><small>Location</small><b>${esc(locationName(e.locationId))}</b></div><div class="meta"><small>Status</small><b>${esc(e.status)}</b></div></div>
 ${e.description?`<div class="panel"><h2>Equipment details</h2><p class="muted">${esc(e.description)}</p></div>`:""}
 <div class="panel"><div class="panel-head"><h2>Maintenance history</h2><span class="pill">${tasks.length} records</span></div>
 ${tasks.length?tasks.map(t=>`<div class="history-item"><strong>${esc(t.title)}</strong><small class="muted"> · ${new Date(t.date+"T00:00:00").toLocaleDateString()}</small><p>${esc(t.description||"No notes recorded")}</p>${t.parts.length?`<p><b>Parts replaced:</b> ${t.parts.map(x=>{let p=db.parts.find(p=>p.id===x.partId);return p?`${esc(p.number)} × ${x.qty}`:"[Part removed]" }).join(", ")}</p>`:""}</div>`).join(""):'<div class="empty">No maintenance history recorded yet.</div>'}</div>`;
 $("addTask").onclick=()=>taskForm(e);$("editEquipment").onclick=()=>editEquipment(e.id);
}
function taskForm(e){
 let allowed=db.assignments.filter(a=>a.typeId===e.typeId).map(a=>a.partId).map(id=>db.parts.find(p=>p.id===id)).filter(Boolean);
 modal("Add maintenance task",`<form id="taskForm"><div class="form-grid"><label>Task date<input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required></label><label>Task type<select name="title"><option>Service</option><option>Inspection</option><option>Repair</option><option>Breakdown</option><option>Component replacement</option><option>Other</option></select></label><label class="field-full">Work performed / findings<textarea name="description" placeholder="Describe work completed, findings and observations"></textarea></label></div>
 <div class="panel"><h2>Components replaced</h2><p class="muted">Only parts assigned to ${esc(equipmentType(e.typeId))} are shown.</p>${allowed.length?allowed.map(p=>`<div class="check" style="margin:7px 0"><input type="checkbox" name="part_${p.id}" id="p_${p.id}"><label for="p_${p.id}" style="flex:1;color:var(--ink)">${esc(p.number)} — ${esc(p.description)}</label><input aria-label="Quantity" name="qty_${p.id}" type="number" min="1" value="1" style="width:65px;margin:0"></div>`).join(""):'<div class="empty">No parts assigned to this equipment type. Configure assignments in Settings.</div>'}</div>
 <div class="form-actions"><button type="button" id="cancelTask" class="secondary">Cancel</button><button class="primary">Save maintenance</button></div></form>`);
 $("cancelTask").onclick=closeModal;$("taskForm").onsubmit=ev=>{ev.preventDefault();let f=new FormData(ev.target),parts=allowed.filter(p=>f.get("part_"+p.id)).map(p=>({partId:p.id,qty:Math.max(1,Number(f.get("qty_"+p.id)||1))}));db.tasks.push({id:uid(),equipmentId:e.id,date:f.get("date"),title:f.get("title"),description:f.get("description").trim(),parts,createdAt:new Date().toISOString()});save();closeModal();renderDetail();render();toast("Maintenance task saved.")};
}
function partForm(id=null){
 let p=db.parts.find(x=>x.id===id)||{number:"",description:"",categories:[]};
 modal(id?"Edit part":"Add part",`<form id="partForm"><div class="form-grid"><label>Part number<input name="number" required value="${esc(p.number)}"></label><label class="field-full">Part description<input name="description" required value="${esc(p.description)}"></label><label class="field-full">Categories <span class="muted">(enter one or more, separated by commas)</span><input name="categories" value="${esc(p.categories.join(", "))}" placeholder="e.g. Seals, Hydraulic"></label></div><div class="form-actions"><button type="button" id="cancelPart" class="secondary">Cancel</button><button class="primary">Save part</button></div></form>`);
 $("cancelPart").onclick=closeModal;$("partForm").onsubmit=ev=>{ev.preventDefault();let f=new FormData(ev.target),data={number:f.get("number").trim(),description:f.get("description").trim(),categories:f.get("categories").split(",").map(s=>s.trim()).filter(Boolean)};if(id)Object.assign(p,data);else db.parts.push({id:uid(),...data});save();closeModal();render();toast("Part saved.")};
}
function typeForm(id=null){
 let t=db.types.find(x=>x.id===id)||{name:""},assigned=db.assignments.filter(a=>a.typeId===id).map(a=>a.partId);
 modal(id?"Configure equipment type":"Add equipment type",`<form id="typeForm"><label>Equipment type name<input name="name" required value="${esc(t.name)}" placeholder="e.g. HC28 Drifter"></label><div class="panel"><h2>Assign parts to this type</h2><p class="muted">Select all parts that should be available when recording maintenance for this equipment type.</p>${db.parts.length?db.parts.map(p=>`<label class="check"><input type="checkbox" name="part" value="${p.id}" ${assigned.includes(p.id)?"checked":""}> <span><b>${esc(p.number)}</b> — ${esc(p.description)}</span></label>`).join(""):'<div class="empty">Add parts in the Parts database first.</div>'}</div><div class="form-actions"><button type="button" id="cancelType" class="secondary">Cancel</button><button class="primary">Save type</button></div></form>`);
 $("cancelType").onclick=closeModal;$("typeForm").onsubmit=ev=>{ev.preventDefault();let f=new FormData(ev.target);if(id)t.name=f.get("name").trim();else{t={id:uid(),name:f.get("name").trim()};db.types.push(t)}db.assignments=db.assignments.filter(a=>a.typeId!==t.id);f.getAll("part").forEach(pid=>db.assignments.push({typeId:t.id,partId:pid}));save();closeModal();render();toast("Equipment type saved.")};
}
function locationForm(id=null){let l=db.locations.find(x=>x.id===id)||{name:""};modal(id?"Rename location":"Add location",`<form id="locForm"><label>Location name<input name="name" required value="${esc(l.name)}" placeholder="e.g. Black Chrome"></label><div class="form-actions"><button type="button" id="cancelLoc" class="secondary">Cancel</button><button class="primary">Save</button></div></form>`);$("cancelLoc").onclick=closeModal;$("locForm").onsubmit=e=>{e.preventDefault();let name=new FormData(e.target).get("name").trim();if(id)l.name=name;else db.locations.push({id:uid(),name});save();closeModal();render();toast("Location saved.")}}
async function changePin(){if(!await admin())return;modal("Change administrator PIN",`<form id="newPin"><label>New PIN<input name="pin" type="password" inputmode="numeric" minlength="4" required></label><label>Confirm PIN<input name="confirm" type="password" inputmode="numeric" minlength="4" required></label><div class="form-actions"><button type="button" id="cancelPin" class="secondary">Cancel</button><button class="primary">Update PIN</button></div></form>`);$("cancelPin").onclick=closeModal;$("newPin").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);if(f.get("pin")!==f.get("confirm")){toast("PINs do not match.");return}db.pin=f.get("pin");save();closeModal();toast("Administrator PIN changed.")}}
function exportBackup(){let blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="maintenance-tracker-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(a.href);toast("Backup exported.")}
function importBackup(file){let r=new FileReader();r.onload=()=>{try{let x=JSON.parse(r.result);if(!x||!Array.isArray(x.equipment)||!Array.isArray(x.types)||!Array.isArray(x.parts)||!Array.isArray(x.tasks))throw Error();if(!confirm("Importing replaces all current app data. Continue only if you have exported a backup."))return;db={...structuredClone(defaults),...x};save();render();toast("Backup restored.")}catch{toast("Invalid backup file.")}};r.readAsText(file)}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.view));
$("addEquipment").onclick=equipmentForm;$("addPart").onclick=()=>partForm();$("addType").onclick=()=>typeForm();$("addLocation").onclick=()=>locationForm();$("changePin").onclick=changePin;
$("closeModal").onclick=closeModal;$("backToEquipment").onclick=()=>show("equipment");
["equipmentSearch","equipmentLocation","homeSearch","homeLocation"].forEach(id=>$(id).addEventListener("input",renderEquipment));
$("exportData").onclick=exportBackup;$("importData").onchange=e=>{if(e.target.files[0])importBackup(e.target.files[0]);e.target.value=""};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").classList.remove("hidden")});
$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").classList.add("hidden")}else toast("Use your browser menu and choose Add to Home Screen.")};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
load();render();