import {EVENT_CATALOG} from '../src/event-catalog.js';
import {INVENTORY_ITEMS,OTHER_ITEM_IMAGES} from '../src/inventory-catalog.js';
import {GENERAL_BUILDINGS,buildingImage} from '../src/building-catalog.js';
import {CITY_PROFILES} from '../src/city-profiles.js';
import {buildPlaytestMap} from '../src/playtest-map.js';
import {characterPortrait} from '../src/family-portraits.js';
import {CITIES} from '../src/cities.js';
import {VILLAGES} from '../src/villages.js';
import {equipmentSpec} from '../src/industry-system.js';
import {taxPolicyRule,averageOpinion} from '../src/rules.js';
import {estimateCityTax} from '../src/monthly-economy.js';
import {formatMarketPrice} from '../src/economy-system.js';
import {slotEquipmentDetails,slotStats} from '../src/military-system.js';
import {PLAYER, FOREIGN_KINGDOMS, loadLedger} from '../src/diplomatic-ledger.js';
import {DRAFT_KEY, V11_DRAFT_KEY, V10_DRAFT_KEY, V9_DRAFT_KEY, V8_DRAFT_KEY, V7_DRAFT_KEY, V6_DRAFT_KEY, V5_DRAFT_KEY, V4_DRAFT_KEY, V3_DRAFT_KEY, PREVIOUS_DRAFT_KEY, LEGACY_DRAFT_KEY, newCampaignDraft, campaignOpenCityWarehouse, campaignBuyCityMaterial, campaignSellCityStock, campaignDiscardCityInventory, campaignInventoryAvailable, campaignReserveStock, campaignReleaseStock, previewCampaignWorkshopProduction, campaignCashHistory, campaignBuildPublic, campaignSellWorkshopStock, workshopFreeSaleQuote, campaignDiscardInventory, campaignGift, campaignMission, campaignWorkshopPlan, campaignTaxPolicy, campaignRoyalConversion, campaignWorkshopPurchase, workshopInputQuote, campaignRecruitment, recruitmentCostMilli, previewCampaignGift, campaignDraftFromLedger, saveCampaignDraft, loadCampaignDraft, restoreCampaignDraft} from '../src/campaign-state.js';

const overlay=document.querySelector('#overlay'), title=document.querySelector('#panel-title'), content=document.querySelector('#panel-content');
const scene=document.querySelector('#scene'), close=document.querySelector('#close');
let lastFocused=null, campaign=null,inventoryCityId=5;
// Saldo adalah integer dalam satuan 0,001 koin: hindari pembulatan float.
const money=n=>`${Math.floor(n/1000)}.${String(n%1000).padStart(3,'0')}`;
function refreshHud(){
 const hud=document.querySelector('.hud');
 const displayMetric=(id,value)=>{const bar=document.querySelector(`#metric-${id}`),out=document.querySelector(`#value-${id}`);if(value===null){bar.value=0;bar.setAttribute('aria-valuetext','Belum tersedia');out.textContent='—';}else{bar.value=value;out.textContent=Number.isInteger(value)?String(value):value.toFixed(1);bar.setAttribute('aria-valuetext',out.textContent+' dari 100');}};
 if (!campaign) {hud.textContent='Kas —   Legitimasi —   Hukum —   Diplomasi —   Turn —';for(const id of ['people','nobles','kingdoms','legitimacy','law','diplomacy'])displayMetric(id,null);return;}
 const state=campaign.diplomacy,date=campaign.date,months=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
 hud.textContent=`Kas ${money(state.kingdoms[PLAYER].coinsMilli)} · Legitimasi ${campaign.points.legitimacy} · Hukum ${campaign.points.law} · Diplomasi ${campaign.points.diplomacy} · ${months[date.month-1]} ${date.year} (parsial)`;
 // Draft Januari hanya mengenal kepemilikan skenario; belum ada okupasi.
 displayMetric('people',averageOpinion(campaign.cities.filter(c=>c.kingdom===PLAYER).map(c=>c.opinion)));
 // Asal kedua keluarga menurut tabel PDF h.114–115; kepemilikan dinamis belum aktif.
 displayMetric('nobles',averageOpinion(campaign.families.filter(f=>['Rajasa','Brawijaya'].includes(f.name)).map(f=>f.opinion)));
 // Hanya relasi asing → Singasari tersedia; bukan opini arah sebaliknya.
 displayMetric('kingdoms',averageOpinion(FOREIGN_KINGDOMS.map(id=>state.relations[id]?.[PLAYER]).filter(value=>value!==undefined)));
 for(const [id,value] of [['legitimacy',campaign.points.legitimacy],['law',campaign.points.law],['diplomacy',campaign.points.diplomacy]])displayMetric(id,value);
 const svg=scene.contentDocument?.documentElement;
 svg?.querySelector('#royal-treasury')?.setAttribute('data-state',state.kingdoms[PLAYER].coinsMilli>=25000?'full':'empty');
 // Belum ada sistem surat; jangan mengklaim ada surat menunggu.
 svg?.querySelector('#royal-pigeon')?.setAttribute('data-state','empty');
}
function button(label,fn){const b=e('button',label);b.type='button';b.addEventListener('click',fn);return b;}
function ledgerControls(){
 addNotice('Draft state parsial Januari 1500, bukan kampanye atau save game lengkap. Turn, ekonomi bulanan, surat, perang dan kondisi menang/kalah belum aktif. Catatan lama dapat dimuat tanpa dihapus.');
 const actions=e('div',undefined,'map-actions');
 actions.append(button('Mulai catatan baru',()=>{try{if((campaign || localStorage.getItem(DRAFT_KEY)!==null || localStorage.getItem(V11_DRAFT_KEY)!==null || localStorage.getItem(V10_DRAFT_KEY)!==null || localStorage.getItem(V9_DRAFT_KEY)!==null || localStorage.getItem(V8_DRAFT_KEY)!==null || localStorage.getItem(V7_DRAFT_KEY)!==null || localStorage.getItem(V6_DRAFT_KEY)!==null || localStorage.getItem(V5_DRAFT_KEY)!==null || localStorage.getItem(V4_DRAFT_KEY)!==null || localStorage.getItem(V3_DRAFT_KEY)!==null || localStorage.getItem(PREVIOUS_DRAFT_KEY)!==null || localStorage.getItem(LEGACY_DRAFT_KEY)!==null) && !confirm('Mulai ulang draft tersimpan? Catatan lama tidak dihapus.'))return;const next=newCampaignDraft();saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('correspondence');}catch(err){message.textContent='Gagal menyimpan: '+err.message;}}));
 actions.append(button('Muat catatan tersimpan',()=>{try{let next=loadCampaignDraft(localStorage);if(!next){const old=loadLedger(localStorage);if(!old)throw Error('belum ada catatan');next=campaignDraftFromLedger(old);saveCampaignDraft(localStorage,next);}campaign=next;refreshHud();show('correspondence');}catch(err){message.textContent='Gagal memuat: '+err.message;}}));
 actions.append(button('Pulihkan cadangan',()=>{try{if(!confirm('Pulihkan cadangan terakhir yang valid? Perubahan setelah cadangan akan hilang.'))return;const next=restoreCampaignDraft(localStorage);campaign=next;refreshHud();show('correspondence');}catch(err){message.textContent='Gagal memulihkan: '+err.message;}}));
 content.append(actions);const message=e('p','', 'notice');message.setAttribute('role','status');content.append(message);
 return message;
}
function showDiplomacy(){
 const message=ledgerControls();if(!campaign)return;
 const state=campaign.diplomacy;
 content.append(e('h2','Hadiah diplomatik · Singasari'),table(['Kerajaan','Kas (koin)','Opinion terhadap Singasari'],FOREIGN_KINGDOMS.map(id=>[id,money(state.kingdoms[id].coinsMilli),state.relations[id][PLAYER]])));
 content.append(e('h2','Misi diplomat'));
 const mission=state.mission;
 content.append(e('p',mission?`Ki Wira Candra bertugas di ${mission.target}.`:'Ki Wira Candra belum ditugaskan.','mission-status'));
 content.append(e('p','Misi aktif segera; bonus Opinion +1 diproses pada fase 8. Fase turn belum aktif dalam draft ini.'));
 if(mission){content.append(button('Panggil diplomat pulang',()=>{try{const next=campaignMission(campaign,null);saveCampaignDraft(localStorage,next);campaign=next;show('correspondence');}catch(err){message.textContent='Misi gagal: '+err.message;}}));}
 else{
  const missionForm=e('form');missionForm.id='mission-form';const missionLabel=e('label','Tujuan diplomat '), missionTarget=e('select');missionTarget.name='target';
  for(const id of FOREIGN_KINGDOMS){const option=e('option',id);option.value=id;missionTarget.append(option);}missionLabel.append(missionTarget);
  const send=e('button','Tugaskan diplomat');send.type='submit';missionForm.append(missionLabel,send);content.append(missionForm);
  missionForm.addEventListener('submit',ev=>{ev.preventDefault();try{const next=campaignMission(campaign,missionTarget.value);saveCampaignDraft(localStorage,next);campaign=next;show('correspondence');}catch(err){message.textContent='Misi gagal: '+err.message;}});
 }

 const form=e('form');form.id='gift-form';
 const label=e('label','Penerima '), select=e('select');select.name='target';for(const id of FOREIGN_KINGDOMS){const option=e('option',id);option.value=id;select.append(option);}label.append(select);
 const amountLabel=e('label',' Jumlah koin '), amount=e('input');amount.name='amount';amount.type='text';amount.inputMode='decimal';amount.required=true;amount.placeholder='mis. 20.000';amountLabel.append(amount);
 const submit=e('button','Kirim hadiah');submit.type='submit';const preview=e('p','Masukkan jumlah untuk melihat dampak sebelum mengirim.');preview.id='gift-preview';preview.setAttribute('aria-live','polite');form.append(label,amountLabel,preview,submit);content.append(form);
 function readAmount(){
  const value=amount.value.trim();if(!/^\d+(?:[.,]\d{1,3})?$/.test(value))throw Error('gunakan angka positif maksimal tiga desimal');
  const [whole,fraction='']=value.replace(',','.').split('.');const n=Number(whole)*1000+Number(fraction.padEnd(3,'0'));
  if(!Number.isSafeInteger(n)||n<=0)throw Error('jumlah tidak valid');return n;
 }
 function updatePreview(){try{const quote=previewCampaignGift(campaign,select.value,readAmount());preview.textContent=`Transfer ${money(quote.amountMilli)} koin · perubahan Opinion ${select.value} +${quote.bonus}`;}catch{preview.textContent='Jumlah tidak sah atau kas tidak mencukupi.';}}
 amount.addEventListener('input',updatePreview);select.addEventListener('change',updatePreview);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{
  const next=campaignGift(campaign,select.value,readAmount());saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('correspondence');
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
 if(panel==='law')showLaw();
 if(panel==='finance'){addNotice('Anggaran bulanan dan perdagangan antarkerajaan belum terintegrasi. Kas berikut adalah kas draft parsial yang dipakai tindakan tersimpan.');if(campaign){content.append(e('p',`Kas Singasari: ${money(campaign.diplomacy.kingdoms[PLAYER].coinsMilli)} koin`));showInventory();showDraftCashHistory();if(campaign.taxPolicy)content.append(e('p',`Kebijakan pajak: ${campaign.taxPolicy} (perhitungan bulanan belum aktif).`));const plan=campaign.workshopPlans[5];if(plan)content.append(e('p',`Pilihan bengkel Malang: ${plan.category} T${plan.itemTier} (belum diproduksi).`));showTaxEstimate();}else content.append(e('p','Mulai atau muat catatan pada panel Merpati.'));}
 if(panel==='correspondence')showDiplomacy();
 overlay.hidden=false;close.focus();
}
function showInventory(){
 const city=campaign.cities.find(c=>c.id===inventoryCityId&&c.kingdom===PLAYER)??campaign.cities.find(c=>c.id===5);inventoryCityId=city.id;
 content.append(e('h2',`Inventori · Gudang ${city.name}`));
 const cityLabel=e('label','Gudang kota '),citySelect=e('select');citySelect.id='inventory-city-select';
 for(const c of campaign.cities.filter(c=>c.kingdom===PLAYER)){const opt=e('option',c.name);opt.value=String(c.id);citySelect.append(opt);}citySelect.value=String(city.id);cityLabel.append(citySelect);content.append(cityLabel);
 citySelect.addEventListener('change',()=>{inventoryCityId=Number(citySelect.value);show('finance');});
 content.append(e('p','Gudang baru dimulai kosong sebagai akun kerajaan, bukan klaim bahwa stok seluruh kota kosong. Stok Malang adalah asumsi playtest lama. Tidak ada perpindahan barang otomatis antarkota.'));
 if(city.id!==5&&!Object.hasOwn(campaign.stock.cityWarehouses,city.id)){
  const feedback=e('p','Gudang kerajaan belum dibuka.');feedback.setAttribute('role','status');
  content.append(button('Buka gudang kerajaan',()=>{try{const next=campaignOpenCityWarehouse(campaign,city.id);saveCampaignDraft(localStorage,next);campaign=next;show('finance');}catch(err){feedback.textContent='Gudang tidak dibuka: '+err.message;}}),feedback);return;
 }
 const grid=e('div',undefined,'inventory-grid');grid.id='inventory-items';
 for(const item of INVENTORY_ITEMS){
  const card=e('article',undefined,'inventory-card');card.dataset.item=item.id;
  const img=e('img');img.src=item.image;img.alt='';img.loading='lazy';
  const amount=campaignInventoryAvailable(campaign,city.id,item.id);card.append(img,e('strong',item.name),e('span',`Stok: ${amount.total} · Dipesan: ${amount.reserved} · Bebas: ${amount.available}`));grid.append(card);
 }
 content.append(grid);
 const form=e('form');form.id='inventory-discard-form';
 const label=e('label','Barang '),select=e('select');select.name='item';
 for(const item of INVENTORY_ITEMS){const opt=e('option',item.name);opt.value=item.id;select.append(opt);}label.append(select);
 const qtyLabel=e('label','Jumlah yang dikurangi '),qty=e('input');qty.type='number';qty.name='quantity';qty.min='1';qty.step='1';qty.required=true;qty.value='1';qtyLabel.append(qty);
 const submit=e('button','Kurangi barang');submit.type='submit';const status=e('p','Mengurangi barang tidak memberikan koin.');status.setAttribute('role','status');
 form.append(label,qtyLabel,submit,status);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{
  if(!qty.validity.valid||!/^\d+$/.test(qty.value))throw Error('jumlah harus bilangan bulat positif');
  const amount=Number(qty.value),item=INVENTORY_ITEMS.find(i=>i.id===select.value);
  if(!confirm(`Kurangi ${amount} ${item.name} dari gudang ${city.name}?`))return;
  const next=campaignDiscardCityInventory(campaign,city.id,select.value,amount);saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('finance');
 }catch(err){status.textContent='Barang tidak dikurangi: '+err.message;}});
 content.append(e('h3',`Reservasi manual · Gudang ${city.name}`));
 content.append(e('p','Barang yang dicadangkan tidak bisa dijual, dibuang, atau dipakai pratinjau produksi. Ini belum membuat kontrak, proyek, atau pasukan. Belum terhubung dengan penyelesaian proyek, perdagangan, atau pasukan.'));
 const reserve=e('form');reserve.id='inventory-reserve-form';
 const reserveLabel=e('label','Barang '),reserveItem=e('select');reserveItem.name='item';
 for(const item of INVENTORY_ITEMS){const opt=e('option',item.name);opt.value=item.id;reserveItem.append(opt);}reserveLabel.append(reserveItem);
 const countLabel=e('label','Jumlah '),count=e('input');count.name='quantity';count.type='number';count.min='1';count.step='1';count.value='1';count.required=true;countLabel.append(count);
 const purposeLabel=e('label','Tujuan '),purpose=e('select');purpose.name='purpose';
 for(const [value,label] of [['construction','Pembangunan'],['trade','Perdagangan'],['military','Militer']]){const o=e('option',label);o.value=value;purpose.append(o);}purposeLabel.append(purpose);
 const submitReserve=e('button','Cadangkan barang');submitReserve.type='submit';const feedback=e('p','');feedback.setAttribute('role','status');reserve.append(reserveLabel,countLabel,purposeLabel,submitReserve,feedback);content.append(reserve);
 reserve.addEventListener('submit',ev=>{ev.preventDefault();try{
  if(!count.validity.valid||!/^\d+$/.test(count.value))throw Error('jumlah harus bilangan bulat positif');
  const next=campaignReserveStock(campaign,city.id,reserveItem.value,Number(count.value),purpose.value);saveCampaignDraft(localStorage,next);campaign=next;show('finance');
 }catch(err){feedback.textContent='Reservasi gagal: '+err.message;}});
 const reservations=e('section');reservations.id='inventory-reservations';
 for(const entry of campaign.stock.reservations.filter(r=>r.cityId===city.id)){const row=e('p',`${entry.id} · ${INVENTORY_ITEMS.find(i=>i.id===entry.itemId).name} ${entry.quantity} · ${entry.purpose} `);
  const release=button(`Lepas ${entry.id}`,()=>{try{const next=campaignReleaseStock(campaign,entry.id);saveCampaignDraft(localStorage,next);campaign=next;show('finance');}catch(err){feedback.textContent='Gagal melepas: '+err.message;}});row.append(release);reservations.append(row);
 }content.append(reservations);
 const buy=e('form');buy.id='city-purchase-form';
 const buyLabel=e('label','Beli bahan '),buyMaterial=e('select');buyMaterial.name='material';for(const [id,name] of [['iron','Besi'],['coal','Batu bara']]){const o=e('option',name);o.value=id;buyMaterial.append(o);}buyLabel.append(buyMaterial);
 const buyQtyLabel=e('label','Jumlah '),buyQty=e('input');buyQty.type='number';buyQty.min='1';buyQty.step='1';buyQty.value='1';buyQty.required=true;buyQtyLabel.append(buyQty);
 const buySubmit=e('button','Beli ke gudang');buySubmit.type='submit';const buyStatus=e('p','Pembelian pasar lokal tanpa batas dan harga dasar adalah asumsi playtest; bukan perdagangan antarkerajaan.');buyStatus.setAttribute('role','status');buy.append(buyLabel,buyQtyLabel,buySubmit,buyStatus);content.append(buy);
 buy.addEventListener('submit',ev=>{ev.preventDefault();try{if(!buyQty.validity.valid||!/^\d+$/.test(buyQty.value))throw Error('jumlah harus bilangan bulat positif');const quote=workshopInputQuote(buyMaterial.value,Number(buyQty.value));if(!confirm(`Beli ${buyQty.value} ${buyMaterial.selectedOptions[0].textContent} untuk gudang ${city.name} seharga ${money(quote.costMilli)} koin?`))return;const next=campaignBuyCityMaterial(campaign,city.id,buyMaterial.value,Number(buyQty.value));saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('finance');}catch(err){buyStatus.textContent='Pembelian gagal: '+err.message;}});
 const sale=e('form');sale.id='workshop-sale-form';
 const saleLabel=e('label','Jual stok bebas '),saleItem=e('select');saleItem.name='material';
 for(const [id,name] of [['iron','Besi'],['coal','Batu bara']]){const opt=e('option',name);opt.value=id;saleItem.append(opt);}saleLabel.append(saleItem);
 const saleQtyLabel=e('label','Jumlah '),saleQty=e('input');saleQty.type='number';saleQty.min='1';saleQty.step='1';saleQty.value='1';saleQty.required=true;saleQtyLabel.append(saleQty);
 const sell=e('button','Jual ke pasar bebas');sell.type='submit';const saleStatus=e('p','Penjualan menggunakan 90% harga dasar, sekali saja; harga dinamis dan perdagangan antarkerajaan belum aktif.');saleStatus.setAttribute('role','status');
 sale.append(saleLabel,saleQtyLabel,sell,saleStatus);content.append(sale);
 sale.addEventListener('submit',ev=>{ev.preventDefault();try{
  if(!saleQty.validity.valid||!/^\d+$/.test(saleQty.value))throw Error('jumlah harus bilangan bulat positif');
  const amount=Number(saleQty.value),quote=workshopFreeSaleQuote(saleItem.value,amount);
  if(!confirm(`Jual ${amount} ${saleItem.selectedOptions[0].textContent} untuk ${money(quote.proceedsMilli)} koin?`))return;
  const next=campaignSellCityStock(campaign,city.id,saleItem.value,amount);saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('finance');
 }catch(err){saleStatus.textContent='Penjualan gagal: '+err.message;}});
 const details=e('details'),summary=e('summary','Aset barang lain · stok belum tersedia');details.append(summary);
 details.append(e('p','Daftar ini hanya memperlihatkan gambar, bukan jumlah inventori atau barang yang dapat diperdagangkan.'));
 const others=e('div',undefined,'inventory-grid');
 for(const filename of OTHER_ITEM_IMAGES){const card=e('article',undefined,'inventory-card'),img=e('img');img.src=`../assets/items/${filename}`;img.alt='';img.loading='lazy';card.append(img,e('span',filename.replace(/\.png$/i,'')),e('span','Stok belum tersedia'));others.append(card);}details.append(others);content.append(details);
}
function showDraftCashHistory(){
 const history=campaignCashHistory(campaign);
 const details=e('details'),summary=e('summary','Riwayat kas draft');details.append(summary);
 details.append(e('p',`Saldo awal ${money(history.openingMilli)} · saldo saat ini ${money(history.closingMilli)} koin. Ini riwayat tindakan Januari, bukan laporan pajak/biaya bulanan.`));
 const describe=d=>{
  if(d.type==='gift')return `Hadiah untuk ${d.target}`;
  if(d.type==='city-purchase'||d.type==='workshop-purchase')return `Pembelian ${d.material==='iron'?'besi':'batu bara'} (${d.quantity}) · ${campaign.cities.find(c=>c.id===(d.cityId??5))?.name??(d.cityId??5)}`;
  if(d.type==='city-sale'||d.type==='workshop-free-sale')return `Penjualan ${d.material==='iron'?'besi':'batu bara'} (${d.quantity}) · ${campaign.cities.find(c=>c.id===(d.cityId??5))?.name??(d.cityId??5)}`;
  if(d.type==='building-construction')return `Pembangunan ${d.name} di ${campaign.cities.find(c=>c.id===d.cityId)?.name??d.cityId}`;
  if(d.type==='recruitment')return `Biaya rekrutmen di ${campaign.cities.find(c=>c.id===d.cityId)?.name??d.cityId}`;
  return d.type;
 };
 if(history.entries.length>30)details.append(e('p','Menampilkan 30 transaksi terakhir.'));
 details.append(table(['Transaksi','Masuk','Keluar','Saldo'],history.entries.slice(-30).map(item=>[describe(item.decision),money(item.incomeMilli),money(item.expenseMilli),money(item.balanceMilli)])));
 content.append(details);
}
function showCityBuildings(container,region,onChanged,allowActions=false){
 container.replaceChildren();if(region.type!=='kota')return;
 const city=campaign?.cities.find(c=>c.id===region.canonicalId),profile=city?.profile??CITY_PROFILES.find(p=>p.id===region.canonicalId);
 if(!profile)return;
 container.append(e('h3',`Bangunan ${region.name} · draft`));
 container.append(e('p',`Slot umum ${profile.buildings.length}/3; produksi khusus dan industri menggunakan slot terpisah. ${allowActions?'Kepemilikan menggunakan daftar skenario awal.':'Lokasi pada peta adalah asumsi playtest.'}`));
 const grid=e('div',undefined,'building-grid');
 for(const [kind,name] of [...profile.buildings.map(name=>['Umum',name]),['Produksi',profile.production],['Industri',profile.industry]]){
  if(!name)continue;const card=e('article',undefined,'building-card'),img=e('img'),path=buildingImage(name);
  if(path){img.src=path;img.alt='';img.loading='lazy';card.append(img);}card.append(e('strong',name),e('span',kind));grid.append(card);
 }
 container.append(grid);
 if(city?.kingdom===PLAYER&&!allowActions){container.append(e('p','Peta hanya menunjukkan pemetaan sementara; pembangunan dilakukan lewat daftar kota skenario di Buku.'));return;}
 if(city?.kingdom===PLAYER){
  container.append(e('p','Pasar, Benteng dan Arena selesai seketika sebagai aturan playtest (durasi tidak ditentukan sumber); biaya dan 1 Legitimasi dibayar sekarang. Efek operasional belum berjalan karena turn terkunci. Kastil dan Akademia menunggu sistem pemilik/Opinion aristokrat.'));
  const status=e('p');status.setAttribute('role','status');container.append(status);
  const catalog=e('div',undefined,'building-grid');
  for(const building of GENERAL_BUILDINGS){
   const card=e('article',undefined,'building-card'),img=e('img');img.src=building.image;img.alt='';img.loading='lazy';
   const supported=['Pasar','Benteng','Arena'].includes(building.name),owned=profile.buildings.includes(building.name),full=profile.buildings.length>=3;
   const b=e('button',!supported?'Belum tersedia':owned?'Sudah ada':full?'Slot penuh':`Bangun ${building.name}`);b.disabled=!supported||owned||full;
   b.addEventListener('click',()=>{try{if(!confirm(`Bangun ${building.name} di ${city.name} seharga ${money(building.costMilli)} koin dan 1 Legitimasi?`))return;
    const next=campaignBuildPublic(campaign,city.id,building.name);saveCampaignDraft(localStorage,next);campaign=next;refreshHud();onChanged();
   }catch(err){status.textContent='Pembangunan gagal: '+err.message;}});
   card.append(img,e('strong',building.name),e('span',`Harga ${money(building.costMilli)} · operasional ${money(building.upkeepMilli)}/turn`),e('small',building.effect),b);catalog.append(card);
  }container.append(catalog);
 }
}
// Prakiraan bukan penerimaan: status operasi dan pemimpin belum tersambung
// ke sistem jabatan/anggaran. Asumsi dijelaskan di layar, bukan ditulis ke kas.
function showTaxEstimate(){
 const rows=[];
 for(const city of campaign.cities.filter(c=>c.kingdom===PLAYER)){
  const leader=campaign.characters.find(c=>c.sourceRole==='kota'&&c.sourceLocationId===city.id);
  if(!leader||!Number.isInteger(leader.intelligence))return;
  const market=city.profile.buildings.includes('Pasar');
  const modifiers=[800,Math.max(-2000,Math.min(2000,(leader.intelligence-50)*40)),city.capital?1000:0];
  const tax=estimateCityTax({city:{id:city.id,npdMilli:city.npd*1000,sharePercent:city.sharePercent,localOpinion:city.opinion,modifiersBp:modifiers,activeModifiers:market?[{buildingId:'pasar',modifierBp:500}]:[]},activeBuildingIds:market?['pasar']:[],taxPolicy:campaign.taxPolicy});
  rows.push([city.name,city.opinion,`${city.sharePercent}%`,formatMarketPrice(tax)]);
 }
 content.append(e('h2','Prakiraan pajak kota (bukan pemasukan)'));
 content.append(e('p','Asumsi: Pasar beroperasi, pemimpin profil sumber bertugas, Bendahara +8%; kebijakan belum dipilih dianggap Normal untuk prakiraan saja. Desa, produksi, perdagangan, biaya dan kejadian tidak termasuk. Kas tidak berubah.'));
 content.append(table(['Kota','Opinion','Bagian raja','Koin/turn (perkiraan)'],rows));
}
function showLaw(){
 addNotice('Undang-undang, dekret dan pengadilan belum terintegrasi. Kebijakan pajak dapat ditetapkan pada draft; pajak dan perubahan Opinion bulanan belum diproses.');
 if(!campaign){content.append(e('p','Mulai atau muat catatan pada panel Merpati.'));return;}
 content.append(e('p',`Supremasi Hukum: ${campaign.points.law}`));
 content.append(e('h2','Kebijakan pajak'));
 const current=e('p',`Kebijakan: ${campaign.taxPolicy??'belum ditetapkan'} · Legitimasi: ${campaign.points.legitimacy}`);current.id='tax-policy-current';content.append(current);
 const form=e('form');form.id='tax-policy-form';const label=e('label','Pilihan '),select=e('select');select.name='policy';
 for(const [id,labelText] of [['rendah','Rendah'],['normal','Normal'],['tinggi','Tinggi']]){const o=e('option',labelText);o.value=id;select.append(o);}if(campaign.taxPolicy)select.value=campaign.taxPolicy;label.append(select);form.append(label);
 const effect=e('p');effect.id='tax-policy-effect';effect.setAttribute('aria-live','polite');
 function update(){const r=taxPolicyRule(select.value),signed=n=>n>0?`+${n}`:String(n);effect.textContent=`Biaya 2 Legitimasi · pajak ${signed(r.taxModifierBp/100)}% · Opinion ${signed(r.opinionPerTurn)} per turn · risiko kerusuhan ${signed(r.unrestChanceBp/100)} poin persentase. Efek per turn belum berjalan.`;}
 select.addEventListener('change',update);update();
 const submit=e('button','Tetapkan kebijakan');submit.type='submit';submit.disabled=campaign.taxPolicySetTurn===campaign.turn;
 const message=e('p',submit.disabled?'Kebijakan sudah ditetapkan pada turn ini.':'');message.id='tax-policy-status';message.setAttribute('role','status');
 form.append(effect,submit,message);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{const next=campaignTaxPolicy(campaign,select.value);saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('law');}catch(err){message.textContent='Kebijakan tidak ditetapkan: '+err.message;}});
}
function table(headers,rows){const wrap=e('div',undefined,'table-wrap'),t=e('table'),head=e('thead'),tr=e('tr');for(const h of headers)tr.append(e('th',h));head.append(tr);t.append(head);const body=e('tbody');for(const row of rows){const line=e('tr');for(const c of row)line.append(e('td',String(c)));body.append(line);}t.append(body);wrap.append(t);return wrap;}
function showWorkshop(){
 const city=campaign.cities.find(c=>c.id===5);
 if(!city || city.kingdom!=='Singasari' || city.profile.industry!=='Bengkel Senjata T1')return;
 content.append(e('h2','Pilihan bengkel Malang'));
 content.append(e('p','Satu kategori dan satu tingkat barang untuk bengkel T1. Stok bengkel Malang adalah asumsi playtest: 1.000 Besi dan 200 Batu bara; bukan angka PDF. Pilihan tersimpan, tetapi produksi dan pengurangan bahan belum diproses karena fase turn belum aktif.'));
 const stock=campaign.stock.workshops[5];content.append(e('p',`Stok bengkel Malang: ${stock.iron} Besi · ${stock.coal} Batu bara · Senjata ${stock.senjata.join('/')} · Zirah ${stock.zirah.join('/')} (T1/T2/T3).`));
 const form=e('form');form.id='workshop-form';
 const categoryLabel=e('label','Kategori '),category=e('select');category.name='category';
 for(const [id,text] of [['senjata','Senjata'],['zirah','Zirah']]){const o=e('option',text);o.value=id;category.append(o);}categoryLabel.append(category);
 const tierLabel=e('label','Tingkat barang '),tier=e('select');tier.name='tier';for(let n=1;n<=3;n++){const o=e('option','T'+n);o.value=String(n);tier.append(o);}tierLabel.append(tier);
 const saved=campaign.workshopPlans[5];if(saved){category.value=saved.category;tier.value=String(saved.itemTier);}
 const preview=e('p');preview.id='workshop-preview';preview.setAttribute('aria-live','polite');
 const status=e('p');status.id='workshop-status';status.setAttribute('role','status');
 const update=()=>{const spec=equipmentSpec({category:category.value,itemTier:Number(tier.value),workshopTier:1});const estimate=previewCampaignWorkshopProduction(campaign,category.value,Number(tier.value));preview.textContent=`Kapasitas maksimum ${spec.capacity} unit/turn; tiap unit: ${spec.recipe.iron} Besi${spec.recipe.coal?` + ${spec.recipe.coal} Batu bara`:''}. Stok bebas dan kas cukup untuk ${estimate.amount} unit; biaya ${money(estimate.costMilli)} koin. Pratinjau memakai asumsi 100 pekerja, belum menjalankan produksi${estimate.reason?` (${estimate.reason})`:''}.`;};
 category.addEventListener('change',update);tier.addEventListener('change',update);update();
 const submit=e('button','Simpan pilihan bengkel');submit.type='submit';form.append(categoryLabel,tierLabel,preview,submit,status);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{const next=campaignWorkshopPlan(campaign,5,category.value,Number(tier.value));saveCampaignDraft(localStorage,next);campaign=next;status.textContent=`Pilihan tersimpan: ${category.value} T${tier.value}. Belum diproduksi.`;}catch(err){status.textContent='Pilihan tidak disimpan: '+err.message;}});
 content.append(e('h3','Beli bahan bengkel · aturan playtest sementara'));
 content.append(e('p','Pembelian langsung tanpa batas pada harga dasar PDF: Besi 0.020 dan Batu bara 0.012 koin/unit, tanpa biaya transaksi. Ini asumsi playtest, bukan perdagangan atau harga dinamis.'));
 const purchase=e('form');purchase.id='workshop-purchase-form';const materialLabel=e('label','Bahan '),material=e('select');material.name='material';
 for(const [id,text] of [['iron','Besi'],['coal','Batu bara']]){const o=e('option',text);o.value=id;material.append(o);}materialLabel.append(material);
 const quantityLabel=e('label','Jumlah unit '),quantity=e('input');quantity.type='number';quantity.name='quantity';quantity.min='1';quantity.step='1';quantity.required=true;quantity.value='100';quantityLabel.append(quantity);
 const quote=e('p');quote.id='workshop-purchase-quote';quote.setAttribute('aria-live','polite');
 const feedback=e('p');feedback.id='workshop-purchase-status';feedback.setAttribute('role','status');
 const updateQuote=()=>{try{const q=workshopInputQuote(material.value,Number(quantity.value));quote.textContent=`Total ${money(q.costMilli)} koin; kas ${money(campaign.diplomacy.kingdoms[PLAYER].coinsMilli)} koin.`;}catch{quote.textContent='Jumlah tidak valid.';}};
 material.addEventListener('change',updateQuote);quantity.addEventListener('input',updateQuote);updateQuote();
 const buy=e('button','Beli bahan');buy.type='submit';purchase.append(materialLabel,quantityLabel,quote,buy,feedback);content.append(purchase);
 purchase.addEventListener('submit',ev=>{ev.preventDefault();try{const next=campaignWorkshopPurchase(campaign,material.value,Number(quantity.value));saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('governance');}catch(err){feedback.textContent='Pembelian gagal: '+err.message;}});

}
function showRoyalConversion(){
 const cities=campaign.cities.filter(c=>c.kingdom===PLAYER&&c.status==='kadipaten');
 content.append(e('h2','Ubah Kadipaten menjadi Kota Kerajaan'));
 content.append(e('p','Biaya 10 Legitimasi; Bagian Raja menjadi 100%, Opinion kota turun 30 poin satu kali, dan pemulihan alami ditangguhkan selama 8 turn. Turn dan penghitung durasi belum aktif.'));
 if(!cities.length){content.append(e('p','Tidak ada Kadipaten milik pemain yang tersedia.'));return;}
 const form=e('form');form.id='royal-conversion-form';const label=e('label','Kota '),select=e('select');select.name='city';
 for(const city of cities){const o=e('option',`${city.name} · Opinion ${city.opinion} → ${Math.max(0,city.opinion-30)}`);o.value=String(city.id);select.append(o);}label.append(select);
 const submit=e('button','Ubah status kota');submit.type='submit';submit.disabled=campaign.points.legitimacy<10;
 const message=e('p',submit.disabled?'Legitimasi tidak cukup.':'');message.id='royal-conversion-status';message.setAttribute('role','status');
 form.append(label,submit,message);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{
  const city=campaign.cities.find(c=>c.id===Number(select.value));
  if(!city)throw Error('kota tidak ditemukan');
  if(!confirm(`Ubah ${city.name} menjadi Kota Kerajaan? Biaya 10 Legitimasi dan Opinion turun 30 poin.`))return;
  const next=campaignRoyalConversion(campaign,city.id);saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('governance');
 }catch(err){message.textContent='Konversi gagal: '+err.message;}});
}
// Operasi kota didasarkan pada daftar skenario, bukan poligon playtest.
function showCityAdministration(){
 content.append(e('h2','Bangunan kota Singasari · daftar skenario'));
 content.append(e('p','Pilih kota dari daftar administrasi, tanpa mengasumsikan identitas poligon atau koneksi peta.'));
 const label=e('label','Kota '),select=e('select');select.id='administration-city-select';
 for(const city of campaign.cities.filter(c=>c.kingdom===PLAYER)){const opt=e('option',city.name);opt.value=String(city.id);select.append(opt);}label.append(select);content.append(label);
 const section=e('section');section.id='administration-building-info';content.append(section);
 const render=()=>{const city=campaign.cities.find(c=>c.id===Number(select.value));if(city)showCityBuildings(section,{type:'kota',canonicalId:city.id,name:city.name},render,true);};
 select.addEventListener('change',render);render();
}
// Daftar ini menampilkan sumber saja; tidak menyuntikkan kartu ke undian turn.
function showEventCatalog(){
 const details=e('details'),summary=e('summary','Katalog referensi event dari PDF');details.id='event-catalog';details.append(summary);
 details.append(e('p','Referensi teks, bukan event yang dapat dimainkan: syarat dan dampak belum terhubung ke kampanye. Bagian ATURAN REVISI mengungguli kutipan naskah sumber lama. Nomor halaman adalah halaman fisik PDF.'));
 const searchLabel=e('label','Cari ID, judul atau teks '),search=e('input');search.type='search';search.id='event-search';searchLabel.append(search);
 const categoryLabel=e('label','Kategori '),category=e('select');category.id='event-category';
 for(const [value,label] of [['all','Semua'],['domestik','Domestik'],['ekonomi','Ekonomi'],['aristokrat','Aristokrat'],['barat','Barat'],['harga','Harga']]){const option=e('option',label);option.value=value;category.append(option);}categoryLabel.append(category);
 const count=e('p');count.id='event-count';count.setAttribute('role','status');
 const choiceLabel=e('label','Event '),choice=e('select');choice.id='event-choice';choiceLabel.append(choice);
 const excerpt=e('pre');excerpt.id='event-source';excerpt.className='event-source';
 const draw=()=>{const event=EVENT_CATALOG.find(x=>x.id===choice.value);excerpt.textContent=event?`${event.id} — ${event.title} · PDF halaman ${event.pages.join(', ')}\n\n${event.sourceText}`:'Tidak ada hasil.';};
 const filter=()=>{const q=search.value.trim().toLocaleLowerCase('id');const matches=EVENT_CATALOG.filter(x=>(category.value==='all'||x.category===category.value)&&(!q||`${x.id} ${x.title} ${x.sourceText}`.toLocaleLowerCase('id').includes(q)));choice.replaceChildren();for(const event of matches){const option=e('option',`${event.id} — ${event.title}`);option.value=event.id;choice.append(option);}count.textContent=`${matches.length} dari ${EVENT_CATALOG.length} entri`;draw();};
 search.addEventListener('input',filter);category.addEventListener('change',filter);choice.addEventListener('change',draw);details.append(searchLabel,categoryLabel,count,choiceLabel,excerpt);filter();content.append(details);
}
function showBook(){
 addNotice('Data bersumber dari dokumen; draft parsial belum merupakan kampanye yang dapat dimainkan. Opinion kota dan keluarga ditampilkan setelah draft dimulai atau dimuat.');
 showEventCatalog();
 if(campaign){showCityAdministration();showWorkshop();showRoyalConversion();}
 content.append(e('h2','25 kota kanonis'),table(['ID','Kota','Kerajaan','Status','NPD','Opinion','Profil pemimpin sumber','Bangunan umum','Produksi khusus','Industri'],(campaign?.cities??CITIES).map(c=>[c.id,c.name,c.kingdom,c.status,c.npd,c.opinion??'—',campaign?.characters.find(p=>p.sourceRole==='kota' && p.sourceLocationId===c.id && !p.retiredCity)?.name??'—',c.profile?.buildings.join(', ')??'—',c.profile?.production??'—',c.profile?.industry??'—'])));
 content.append(e('h2','22 desa kanonis'),table(['ID','Desa','Kota induk','Pajak dasar','Kepala menurut sumber'],(campaign?.villages??VILLAGES).map(v=>[v.id,v.name,(campaign?.cities??CITIES).find(c=>c.id===v.parentCityId)?.name??'—',v.baseTax,campaign?.characters.find(p=>p.id===v.headId)?.name??'—'])));
 if(campaign && campaign.diplomacy.mission)content.append(e('p',`Diplomat Ki Wira Candra bertugas di ${campaign.diplomacy.mission.target}.`));
 if(campaign)showCharacterPortraits();
 if(campaign){content.append(e('p','Profil pemimpin kota/desa dan jenderal berasal dari tabel sumber; hubungan wangsa, kelayakan jabatan, serta penempatan pasukan belum diverifikasi.'));content.append(e('h2','Opinion keluarga (parsial)'),table(['Wangsa','Opinion'],campaign.families.map(f=>[f.name,f.opinion])));content.append(e('h2','Karakter yang ditranskripsi'),table(['Nama','Jabatan / hubungan','Usia','K','Status'],campaign.characters.map(c=>[c.name,c.role??(c.relationship?`${c.relationship} · ${c.family}`:`Profil sumber: ${c.sourceRole}${c.sourceLocationId?' '+c.sourceLocationId:''}${c.retiredCity?' (kota dihapus; kandidat bebas)':''}`),c.age,c.intelligence,c.alive===true&&c.age>=16&&c.imprisoned===false?'Hidup · dewasa · bebas':c.appointmentStatus==='free-candidate'?'Kandidat bebas':'Belum ditetapkan'])));}
}
function showCharacterPortraits(){
 content.append(e('h2','Anggota wangsa'));
 content.append(e('p','Potret dipilih secara acak stabil menurut ID, bukan identifikasi historis. Di bawah 19 tahun memakai potret anak; mulai 19 tahun memakai potret dewasa. Opinion adalah nilai keluarga. Usia belum bertambah karena turn kampanye belum aktif.'));
 const grid=e('div',undefined,'family-grid');grid.id='family-portraits';
 for(const person of campaign.characters.filter(c=>c.family))grid.append(characterCard(person));
 content.append(grid);
 content.append(e('h2','Potret pejabat dan karakter lain'));
 content.append(e('p','Jenis kelamin pejabat adalah asumsi visual dari nama atau gelar bila tidak disebutkan jelas; ini tidak mengubah data karakter.'));
 const others=e('div',undefined,'family-grid');others.id='other-portraits';
 for(const person of campaign.characters.filter(c=>!c.family))others.append(characterCard(person));
 content.append(others);
}
function characterCard(person){
 const portrait=characterPortrait(person);
 const card=e('article',undefined,'family-card');card.dataset.characterId=person.id;
 if(portrait){const image=e('img');image.src=portrait.path;image.alt=`Ilustrasi representatif ${person.name}`;image.loading='lazy';card.append(image);}
 else card.append(e('span','Potret belum tersedia','portrait-unavailable'));
 const detail=e('div');detail.append(e('strong',person.name));
 const role=person.family?`${person.family} · ${person.relationship}`:(person.role??`Profil sumber: ${person.sourceRole}${person.sourceLocationId?' '+person.sourceLocationId:''}`);
 detail.append(e('p',`${role} · ${person.age} tahun · ${portrait?.gender??'jenis kelamin belum diketahui'}`));
 if(person.family){const family=campaign.families.find(f=>f.name===person.family);detail.append(e('p',`Opinion keluarga: ${family?.opinion??'—'} · Kecerdasan: ${person.intelligence}`));}
 else if(portrait?.genderSource==='asumsi nama/gelar')detail.append(e('p','Jenis kelamin: asumsi visual dari nama/gelar.'));
 card.append(detail);return card;
}
// Kalkulator tidak mengasumsikan pasukan atau inventaris awal kampanye.
function showEquipmentPreview(){
 content.append(e('h2','Pratinjau perlengkapan satu slot'));
 content.append(e('p','Masukkan angka sendiri untuk pratinjau. Ini bukan pasukan atau stok kampanye, tidak merekrut dan tidak disimpan.'));
 const form=e('form');form.id='equipment-preview-form';form.noValidate=true;
 const fields=[['troops','Prajurit'],['w1','Senjata T1'],['w2','Senjata T2'],['w3','Senjata T3'],['a1','Zirah T1'],['a2','Zirah T2'],['a3','Zirah T3']];
 for(const [name,text] of fields){const label=e('label',text),input=e('input');input.type='number';input.inputMode='numeric';input.min='0';input.step='1';input.name=name;input.required=true;if(name==='troops')input.max='10000';label.append(input);form.append(label);}
 const submit=e('button','Hitung pratinjau');submit.type='submit';form.append(submit);
 const result=e('p','Masukkan seluruh jumlah untuk melihat rincian.');result.id='equipment-result';result.setAttribute('aria-live','polite');form.append(result);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{
  const inputs=fields.map(([name])=>form.elements.namedItem(name));
  if(inputs.some(input=>!input.validity.valid||!/^\d+$/.test(input.value)))throw Error('jumlah harus bilangan bulat non-negatif; prajurit maksimal 10.000');
  const values=inputs.map(input=>Number(input.value));
  if(values.some(n=>!Number.isSafeInteger(n)))throw Error('jumlah terlalu besar');
  const data={troops:values[0],weapons:values.slice(1,4),armour:values.slice(4,7)};
  const detail=slotEquipmentDetails(data),stats=slotStats(data);
  const line=x=>`T1 ${x.active[0]}, T2 ${x.active[1]}, T3 ${x.active[2]}, tanpa ${x.unarmedBlocks}`;
  result.textContent=`Blok ${detail.blocks} · Senjata: ${line(detail.weapons)} · Zirah: ${line(detail.armour)} · ATK ${stats.atk} · DEF ${stats.def}`;
 }catch(err){result.textContent=`Tidak dapat menghitung: ${err.message}`;}});
}
function showRecruitment(){
 if(!campaign)return;
 content.append(e('h2','Rekrutmen kota'));
 content.append(e('p',`Pasukan awal kerajaan: ${campaign.military.initialTroops} prajurit; lokasi awal belum ditetapkan. Mereka belum dapat dikerahkan. Batch berisi 1.000 orang dan memerlukan 4 turn; antrean maksimal tiga per kota. Turn dan penyelesaian pelatihan belum aktif.`));
 const form=e('form');form.id='recruitment-form';const label=e('label','Kota '),select=e('select');select.name='city';
 for(const city of campaign.cities.filter(c=>c.kingdom===PLAYER)){const o=e('option',city.name);o.value=String(city.id);select.append(o);}label.append(select);
 const details=e('p');details.id='recruitment-quote';details.setAttribute('aria-live','polite');
 const update=()=>{const city=campaign.cities.find(c=>c.id===Number(select.value)),queue=campaign.military.recruitment[city.id]??[],cost=recruitmentCostMilli(city);details.textContent=`Biaya batch mulai sekarang ${money(cost)} koin · antrean ${queue.length}/3. Batch menunggu tidak dibayar sebelum mulai.`;};
 select.addEventListener('change',update);update();
 const submit=e('button','Antrekan 1.000 prajurit');submit.type='submit';const status=e('p');status.id='recruitment-status';status.setAttribute('role','status');form.append(label,details,submit,status);content.append(form);
 form.addEventListener('submit',ev=>{ev.preventDefault();try{const next=campaignRecruitment(campaign,Number(select.value));saveCampaignDraft(localStorage,next);campaign=next;refreshHud();show('military');}catch(err){status.textContent='Rekrutmen gagal: '+err.message;}});
 const rows=[];
 for(const [id,queue] of Object.entries(campaign.military.recruitment))for(const [index,batch] of queue.entries())rows.push([campaign.cities.find(c=>c.id===Number(id)).name,index+1,batch.startedTurn===null?'Menunggu':`Mulai turn ${batch.startedTurn} · selesai turn ${batch.dueTurn}`,money(batch.paidMilli)]);
 if(rows.length)content.append(table(['Kota','Antrean','Status','Dibayar'],rows));
}
// Daftar sekaligus alternatif keyboard untuk memilih poligon playtest.
function showScenarioDirectory(container,regions,onSelect){
 container.append(e('h2','Daftar wilayah · pemetaan playtest'));
 container.append(e('p','Nama berasal dari skenario; penempatannya pada peta bersifat sementara. Pilih nama untuk menyorot wilayah.'));
 const label=e('label','Pilih wilayah '),select=e('select');select.id='scenario-region-select';
 const blank=e('option','Pilih kota atau desa');blank.value='';select.append(blank);
 for(const [type,title] of [['kota','Kota'],['desa','Desa']]){
  const group=document.createElement('optgroup');group.label=title;
  for(const region of regions.filter(r=>r.type===type).sort((a,b)=>a.name.localeCompare(b.name,'id'))){const option=e('option',region.name);option.value=`${region.type}:${region.canonicalId}`;group.append(option);}select.append(group);
 }
 label.append(select);container.append(label);
 const info=e('p','Pilih nama dari daftar atau sentuh wilayah pada peta.');info.id='scenario-region-info';info.setAttribute('aria-live','polite');container.append(info);
 const buildings=e('section');buildings.id='city-building-info';container.append(buildings);
 select.addEventListener('change',()=>{const region=regions.find(r=>`${r.type}:${r.canonicalId}`===select.value);if(region)onSelect(region,true);});
 return {select,info,buildings};
}
async function showMap(){
 content.append(document.querySelector('#map-template').content.cloneNode(true));
 const directory=e('section');directory.id='map-directory';content.append(directory);
 showRecruitment();
 showEquipmentPreview();
 const mapObject=content.querySelector('#map'), info=content.querySelector('#region-info');
 let map,regions;
 try {
  const [geometryResponse,mappingResponse]=await Promise.all([fetch('../assets/map/wilayah_47.json'),fetch('../assets/map/pemetaan-playtest.json')]);
  if(!geometryResponse.ok||!mappingResponse.ok)throw Error('file tidak dapat dimuat');
  map=await geometryResponse.json();const mapping=await mappingResponse.json();
  regions=buildPlaytestMap(map,mapping,campaign?.cities??CITIES,campaign?.villages??VILLAGES);
 }
 catch(err){info.textContent='Peta tidak dapat dimuat: '+err.message;return;}
 if(!mapObject.isConnected)return;
 const byId=new Map(regions.map(r=>[r.id,r]));
 function init(){
  const svg=mapObject.contentDocument?.documentElement;if(!svg){info.textContent='Gambar peta tidak dapat dibuka.';return;}
  // SVG percentage-sized sea shrinks with the changed viewBox; pin to the full map.
  const sea=svg.getElementById('sea');if(sea){sea.setAttribute('width',map.viewBox[0]);sea.setAttribute('height',map.viewBox[1]);}
  const colors={Singasari:'#e49d55',Kadiri:'#ce6864',Kanjuruhan:'#ad86c8',Kahuripan:'#5ca9ac',Jenggala:'#d7bd64',Mataram:'#8daa64',Kalingga:'#7b9fcb'};
  for(const r of regions){const path=svg.getElementById(r.id);if(path){path.setAttribute('fill',colors[r.kingdom]??'#a8a8a8');path.setAttribute('aria-label',`${r.type} ${r.name}, pemetaan sementara`);}}
  const svgNS='http://www.w3.org/2000/svg';
  const routes=svg.ownerDocument.createElementNS(svgNS,'g');routes.id='playtest-sea-routes';routes.setAttribute('pointer-events','none');
  for(const r of regions)for(const id of r.neighborsSea)if(r.id<id){const other=byId.get(id),line=svg.ownerDocument.createElementNS(svgNS,'line');line.setAttribute('x1',r.center[0]);line.setAttribute('y1',r.center[1]);line.setAttribute('x2',other.center[0]);line.setAttribute('y2',other.center[1]);line.setAttribute('stroke','#325674');line.setAttribute('stroke-width','4');line.setAttribute('stroke-dasharray','10 8');line.setAttribute('opacity','0.8');routes.append(line);}
  svg.insertBefore(routes,svg.getElementById('settlements'));
  const labels=svg.ownerDocument.createElementNS(svgNS,'g');labels.id='playtest-labels';labels.setAttribute('display','none');labels.setAttribute('pointer-events','none');
  for(const r of regions){const text=svg.ownerDocument.createElementNS(svgNS,'text');text.setAttribute('x',r.center[0]);text.setAttribute('y',r.center[1]+28);text.setAttribute('text-anchor','middle');text.setAttribute('font-family','sans-serif');text.setAttribute('font-size','13');text.setAttribute('font-weight','bold');text.setAttribute('fill','#fff');text.setAttribute('stroke','#352619');text.setAttribute('stroke-width','3');text.setAttribute('paint-order','stroke');text.textContent=(r.capital?'★ ':'')+r.name;labels.append(text);}
  svg.append(labels);
  const labelsButton=content.querySelector('#map-labels');
  labelsButton.addEventListener('click',()=>{const visible=labels.getAttribute('display')==='none';labels.setAttribute('display',visible?'inline':'none');labelsButton.setAttribute('aria-pressed',String(visible));labelsButton.textContent=visible?'Sembunyikan nama':'Tampilkan nama';});
  const legend=e('div',undefined,'map-legend');legend.setAttribute('aria-label','Legenda kerajaan pada peta sementara');
  for(const [kingdom,color] of Object.entries(colors)){const item=e('span',kingdom),swatch=e('i');swatch.style.backgroundColor=color;swatch.setAttribute('aria-hidden','true');item.prepend(swatch);legend.append(item);}
  legend.append(e('span','Garis putus-putus: rute laut playtest, belum aktif'));
  content.querySelector('.map-window').after(legend);
  let selected=null;
  const directoryControls=showScenarioDirectory(directory,regions,(region,focus)=>selectRegion(region,focus));
  const names=ids=>ids.map(id=>byId.get(id)?.name??id).join(', ')||'tidak ada';
  function selectRegion(region,focus=false){
   if(selected){const old=svg.getElementById(selected.id);if(old){if(selected.style===null)old.removeAttribute('style');else old.setAttribute('style',selected.style);}}
   const path=svg.getElementById(region.id);selected={id:region.id,style:path?.getAttribute('style')??null};if(path){path.style.stroke='#fff5b0';path.style.strokeWidth='7';}
   let details=region.type==='kota'?`Status ${region.status} · NPD ${region.npd} · Opinion ${region.opinion??'—'}`:`Kota induk ${region.parentCityName} · Pajak dasar ${region.tax}`;
   if(region.type==='desa'&&!region.neighborsLand.includes(region.parentRegionId))details+=' · Kota induk tidak bertetangga di pemetaan ini';
   const city=region.type==='kota'?campaign?.cities.find(c=>c.id===region.canonicalId):null;
   if(city?.kingdom===PLAYER)details+=` · Bangunan kota: ${city.profile.buildings.join(', ')||'—'} · Produksi khusus: ${city.profile.production??'—'} · Industri: ${city.profile.industry??'—'} · Operasi bulanan belum aktif`;

   const text=`${region.type==='kota'?'Kota':'Desa'} ${region.name} · ${region.id} · pemetaan sementara playtest · Kerajaan, pemilik legal dan pengendali awal: ${region.kingdom} (asumsi skenario, bukan status dinamis) · ${details} · Tetangga darat: ${names(region.neighborsLand)} · Jalur laut playtest (belum aktif): ${names(region.neighborsSea)}.`;
   info.textContent=text;directoryControls.info.textContent=text;showCityBuildings(directoryControls.buildings,region,()=>selectRegion(region,false));directoryControls.select.value=`${region.type}:${region.canonicalId}`;
   if(focus){const w=800,h=w*1080/1920;box={x:region.center[0]-w/2,y:region.center[1]-h/2,w,h};apply();}
  }
  let box={x:0,y:0,w:1920,h:1080},gesture=null,moved=false,multi=false;
  const pointers=new Map();
  const apply=()=>{box.x=Math.max(0,Math.min(1920-box.w,box.x));box.y=Math.max(0,Math.min(1080-box.h,box.y));svg.setAttribute('viewBox',`${box.x} ${box.y} ${box.w} ${box.h}`);};
  const zoom=(factor)=>{const w=Math.max(240,Math.min(1920,box.w*factor)),h=w*1080/1920;box={x:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};apply();};
  content.querySelector('#zoom-in')?.addEventListener('click',()=>zoom(.75));
  content.querySelector('#zoom-out')?.addEventListener('click',()=>zoom(1/.75));
  content.querySelector('#zoom-reset')?.addEventListener('click',()=>{pointers.clear();gesture=null;box={x:0,y:0,w:1920,h:1080};apply();});
  // Simpan invers matriks pada awal gerakan: getScreenCTM menangani area
  // letterbox SVG dan viewBox yang sudah di-zoom, tidak hanya rasio elemen.
  const world=(inverse,p)=>new DOMPoint(p.x,p.y).matrixTransform(inverse);
  const midpoint=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function resetGesture(){
   const list=[...pointers.values()];if(!list.length){gesture=null;return;}
   const matrix=svg.getScreenCTM();if(!matrix){gesture=null;return;}
   const inverse=matrix.inverse(),base={...box};
   if(list.length===1)gesture={kind:'pan',inverse,base,start:world(inverse,list[0])};
   else {const center=midpoint(list[0],list[1]);gesture={kind:'pinch',inverse,base,anchor:world(inverse,center),distance:distance(list[0],list[1])};}
  }
  svg.style.touchAction='none';
  svg.addEventListener('pointerdown',ev=>{
   if(pointers.size===0){moved=false;multi=false;}
   pointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY,startX:ev.clientX,startY:ev.clientY});
   if(pointers.size>1){multi=true;moved=true;}
   try{svg.setPointerCapture(ev.pointerId);}catch{/* synthetic pointer or unsupported capture */}
   resetGesture();
  });
  svg.addEventListener('pointermove',ev=>{
   const point=pointers.get(ev.pointerId);if(!point)return;
   point.x=ev.clientX;point.y=ev.clientY;
   if(Math.hypot(point.x-point.startX,point.y-point.startY)>4)moved=true;
   if(!gesture)return;
   const list=[...pointers.values()];
   if(gesture.kind==='pan'&&list.length===1){const p=world(gesture.inverse,list[0]);box={...gesture.base,x:gesture.base.x-(p.x-gesture.start.x),y:gesture.base.y-(p.y-gesture.start.y)};apply();}
   else if(gesture.kind==='pinch'&&list.length>=2&&gesture.distance>0){
    const dist=distance(list[0],list[1]);if(dist<1)return;
    const width=Math.max(240,Math.min(1920,gesture.base.w*gesture.distance/dist));
    const factor=width/gesture.base.w,current=world(gesture.inverse,midpoint(list[0],list[1]));
    box={x:gesture.anchor.x-(current.x-gesture.base.x)*factor,y:gesture.anchor.y-(current.y-gesture.base.y)*factor,w:width,h:width*1080/1920};apply();
   }
  });
  function finishPointer(ev,cancelled){
   if(!pointers.has(ev.pointerId))return;
   pointers.delete(ev.pointerId);
   if(!cancelled&&!pointers.size&&!moved&&!multi){
    const hit=svg.ownerDocument.elementFromPoint(ev.clientX,ev.clientY),id=hit?.closest?.('.region')?.id??hit?.closest?.('[id^="settlement-"]')?.id?.replace('settlement-','region-');
    const r=byId.get(id);if(r)selectRegion(r);
   }
   if(cancelled){moved=true;multi=true;}resetGesture();
  }
  svg.addEventListener('pointerup',ev=>finishPointer(ev,false));
  svg.addEventListener('pointercancel',ev=>finishPointer(ev,true));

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
  document.querySelector('#scene-warning').hidden=true;
  if(root.dataset.appBound==='true')return;
  root.addEventListener('kingdom:select',event=>show(event.detail.feature));
  root.dataset.appBound='true';refreshHud();
 }catch{document.querySelector('#scene-warning').hidden=false;}
}
scene.addEventListener('load',initScene);
if(scene.contentDocument?.documentElement?.localName==='svg')initScene();
