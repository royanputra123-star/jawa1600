import {CITIES} from '../src/cities.js';
import {VILLAGES} from '../src/villages.js';
import {validateMap} from '../src/map-system.js';

const overlay=document.querySelector('#overlay'), title=document.querySelector('#panel-title'), content=document.querySelector('#panel-content');
const scene=document.querySelector('#scene'), close=document.querySelector('#close');
let lastFocused=null;
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const addNotice=(text)=>content.append(e('p',text,'notice'));
const names={governance:'Buku · Administrasi',law:'Palu · Hukum',military:'Peta · Wilayah',finance:'Kantong emas · Keuangan',correspondence:'Merpati · Surat'};
function show(panel){
 if(!Object.hasOwn(names,panel))return;
 lastFocused=document.activeElement;title.textContent=names[panel];content.replaceChildren();
 if(panel==='governance') showBook();
 if(panel==='military') showMap();
 if(panel==='law')addNotice('Sistem hukum, kebijakan, dekret, dan pengadilan belum terintegrasi. Tidak ada keputusan yang dapat diambil dalam versi ini.');
 if(panel==='finance')addNotice('Kas, perdagangan dan anggaran belum terintegrasi ke kampanye. Tidak ada saldo atau transaksi fiktif yang ditampilkan.');
 if(panel==='correspondence')addNotice('Surat, event, dan diplomasi belum terintegrasi. Tidak ada pesan kampanye yang dibuat dalam versi ini.');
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
scene.addEventListener('load',()=>{try{const doc=scene.contentDocument;if(!doc?.documentElement)throw Error();doc.documentElement.addEventListener('kingdom:select',event=>show(event.detail.feature));}catch{document.querySelector('#scene-warning').hidden=false;}});
