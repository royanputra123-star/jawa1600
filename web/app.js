import {CITIES} from '../src/cities.js';
import {VILLAGES} from '../src/villages.js';
import {validateMap} from '../src/map-system.js';
import {PLAYER, FOREIGN_KINGDOMS, LEDGER_KEY, initialLedger, readLedger, recordGift, saveLedger, loadLedger} from '../src/diplomatic-ledger.js';

const overlay=document.querySelector('#overlay'), title=document.querySelector('#panel-title'), content=document.querySelector('#panel-content');
const scene=document.querySelector('#scene'), close=document.querySelector('#close');
let lastFocused=null, ledger=null;
const money=n=>(n/1000).toFixed(3);
function refreshHud(){
 const hud=document.querySelector('.hud');
 if (!ledger) {hud.textContent='Kas —   Legitimasi —   Hukum —   Diplomasi —   Turn —';return;}
 const state=readLedger(ledger);hud.textContent=`Kas ${money(state.kingdoms[PLAYER].coinsMilli)} · Legitimasi — · Hukum — · Diplomasi — · Januari 1500 (parsial)`;
 const svg=scene.contentDocument?.documentElement;
 svg?.querySelector('#royal-treasury')?.setAttribute('data-state',state.kingdoms[PLAYER].coinsMilli>=25000?'full':'empty');
 // Belum ada sistem surat; jangan mengklaim ada surat menunggu.
 svg?.querySelector('#royal-pigeon')?.setAttribute('data-state','empty');
}
function button(label,fn){const b=e('button',label);b.type='button';b.addEventListener('click',fn);return b;}
function ledgerControls(){
 addNotice('Catatan diplomasi parsial Januari 1500, bukan kampanye atau save game. Turn, ekonomi bulanan, surat, perang dan kondisi menang/kalah belum aktif.');
 const actions=e('div',undefined,'map-actions');
 actions.append(button('Mulai catatan baru',()=>{try{if((ledger || localStorage.getItem(LEDGER_KEY)!==null) && !confirm('Mulai ulang dan hapus catatan diplomasi tersimpan?'))return;const next=initialLedger();saveLedger(localStorage,next);ledger=next;refreshHud();show('correspondence');}catch(err){message.textContent='Gagal menyimpan: '+err.message;}}));
 actions.append(button('Muat catatan tersimpan',()=>{try{const next=loadLedger(localStorage);if(!next)throw Error('belum ada catatan');ledger=next;refreshHud();show('correspondence');}catch(err){message.textContent='Gagal memuat: '+err.message;}}));
 content.append(actions);const message=e('p','', 'notice');message.setAttribute('role','status');content.append(message);
 return message;
}
function showDiplomacy(){
 const message=ledgerControls();if(!ledger)return;
 const state=readLedger(ledger);
 content.append(e('h2','Hadiah diplomatik · Singasari'),table(['Kerajaan','Kas (koin)','Opinion terhadap Singasari'],FOREIGN_KINGDOMS.map(id=>[id,money(state.kingdoms[id].coinsMilli),state.relations[id][PLAYER]])));
 const form=e('form');form.id='gift-form';
 const label=e('label','Penerima '), select=e('select');select.name='target';for(const id of FOREIGN_KINGDOMS){const option=e('option',id);option.value=id;select.append(option);}label.append(select);
 const amountLabel=e('label',' Jumlah koin '), amount=e('input');amount.name='amount';amount.type='text';amount.inputMode='decimal';amount.required=true;amount.placeholder='mis. 20.000';amountLabel.append(amount);
 const submit=e('button','Kirim hadiah');submit.type='submit';form.append(label,amountLabel,submit);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{
  const value=amount.value.trim();if(!/^\d+(?:[.,]\d{1,3})?$/.test(value))throw Error('gunakan angka positif maksimal tiga desimal');
  const [whole,fraction='']=value.replace(',','.').split('.');const n=Number(whole)*1000+Number(fraction.padEnd(3,'0'));
  if(!Number.isSafeInteger(n)||n<=0)throw Error('jumlah tidak valid');
  const next=recordGift(ledger,select.value,n);saveLedger(localStorage,next);ledger=next;refreshHud();show('correspondence');
 }catch(err){message.textContent='Hadiah tidak dikirim: '+err.message;}});
}

const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const addNotice=(text)=>content.append(e('p',text,'notice'));
const names={governance:'Buku · Administrasi',law:'Palu · Hukum',military:'Peta · Wilayah',finance:'Kantong emas · Keuangan',correspondence:'Merpati · Surat'};
function show(panel){
 if(!Object.hasOwn(names,panel))return;
 lastFocused=document.activeElement;title.textContent=names[panel];content.replaceChildren();
 if(panel==='governance') showBook();
 if(panel==='military') showMap();
 if(panel==='law')addNotice('Sistem hukum, kebijakan, dekret, dan pengadilan belum terintegrasi. Tidak ada keputusan yang dapat diambil dalam versi ini.');
 if(panel==='finance'){addNotice('Perdagangan dan anggaran belum terintegrasi. Kas berikut hanya catatan diplomasi parsial, bukan state kampanye.');if(ledger)content.append(e('p',`Kas Singasari: ${money(readLedger(ledger).kingdoms[PLAYER].coinsMilli)} koin`));else content.append(e('p','Mulai atau muat catatan pada panel Merpati.'));}
 if(panel==='correspondence')showDiplomacy();
 overlay.hidden=false;close.focus();
}
function table(headers,rows){const wrap=e('div',undefined,'table-wrap'),t=e('table'),head=e('thead'),tr=e('tr');for(const h of headers)tr.append(e('th',h));head.append(tr);t.append(head);const body=e('tbody');for(const row of rows){const line=e('tr');for(const c of row)line.append(e('td',String(c)));body.append(line);}t.append(body);wrap.append(t);return wrap;}
function showBook(){
 addNotice('Data berikut berasal dari dokumen revisi; ini adalah pembaca data, bukan kampanye yang dapat dimainkan.');
 content.append(e('h2','25 kota kanonis'),table(['ID','Kota','Kerajaan','Status','NPD'],CITIES.map(c=>[c.id,c.name,c.kingdom,c.status,c.npd])));
 content.append(e('h2','22 desa kanonis'),table(['ID','Desa','Kota induk','Pajak dasar'],VILLAGES.map(v=>[v.id,v.name,CITIES.find(c=>c.id===v.parentCityId)?.name??'—',v.baseTax])));
}
async function showMap(){
 content.append(document.querySelector('#map-template').content.cloneNode(true));
 const mapObject=content.querySelector('#map'), info=content.querySelector('#region-info');
 let map;
 try {const response=await fetch('../assets/map/wilayah_47.json');if(!response.ok)throw Error('file tidak dapat dimuat');map=await response.json();const errors=validateMap(map);if(errors.length)throw Error(errors.join('; '));}
 catch(err){info.textContent='Peta tidak dapat dimuat: '+err.message;return;}
 if(!mapObject.isConnected)return;
 const byId=new Map(map.regions.map(r=>[r.id,r]));
 function init(){
  const svg=mapObject.contentDocument?.documentElement;if(!svg){info.textContent='Gambar peta tidak dapat dibuka.';return;}
  let box={x:0,y:0,w:1920,h:1080},drag=null,moved=false;
  const apply=()=>svg.setAttribute('viewBox',`${box.x} ${box.y} ${box.w} ${box.h}`);
  const zoom=(factor)=>{const w=Math.max(240,Math.min(1920,box.w*factor)),h=w*1080/1920;box={x:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};apply();};
  content.querySelector('#zoom-in')?.addEventListener('click',()=>zoom(.75));
  content.querySelector('#zoom-out')?.addEventListener('click',()=>zoom(1/.75));
  content.querySelector('#zoom-reset')?.addEventListener('click',()=>{box={x:0,y:0,w:1920,h:1080};apply();});
  svg.style.touchAction='none';
  svg.addEventListener('pointerdown',ev=>{drag={x:ev.clientX,y:ev.clientY,box:{...box}};moved=false;svg.setPointerCapture?.(ev.pointerId);});
  svg.addEventListener('pointermove',ev=>{if(!drag)return;const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;const rect=svg.getBoundingClientRect();if(rect.width&&rect.height){box.x=drag.box.x-dx*box.w/rect.width;box.y=drag.box.y-dy*box.h/rect.height;apply();}});
  svg.addEventListener('pointerup',ev=>{if(!drag)return;drag=null;if(moved)return;const id=svg.ownerDocument.elementFromPoint(ev.clientX,ev.clientY)?.closest?.('.region')?.id;const r=byId.get(id);if(r)info.textContent=`${r.id} · ${r.type} · nama dan pemilik belum diverifikasi · tetangga darat: ${r.neighbors.join(', ')||'tidak ada'}`;});
  svg.addEventListener('pointercancel',()=>{drag=null;});
 }
 if(mapObject.contentDocument?.documentElement?.localName==='svg')init();else mapObject.addEventListener('load',init,{once:true});
}
function hide(){overlay.hidden=true;content.replaceChildren();lastFocused?.focus?.();}
close.addEventListener('click',hide);overlay.addEventListener('click',event=>{if(event.target===overlay)hide();});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!overlay.hidden)hide();});
document.querySelectorAll('nav [data-panel]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.panel)));
function initScene(){
 try{
  const doc=scene.contentDocument, root=doc?.documentElement;
  if(!root || root.localName!=='svg')throw Error('SVG belum tersedia');
  if(root.dataset.appBound==='true')return;
  root.addEventListener('kingdom:select',event=>show(event.detail.feature));
  root.dataset.appBound='true';refreshHud();
 }catch{document.querySelector('#scene-warning').hidden=false;}
}
scene.addEventListener('load',initScene);
if(scene.contentDocument?.readyState==='complete')initScene();
