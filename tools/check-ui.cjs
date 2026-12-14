const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined});
 try{
  for(const viewport of [{width:1280,height:720},{width:390,height:844}]){
   const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/web/',{waitUntil:'load'});
   await page.evaluate(()=>localStorage.clear());
   await page.waitForFunction(()=>document.querySelector('#scene').contentDocument?.documentElement?.dataset.appBound==='true');
   for(const [panel,label] of [['governance','Buku'],['law','Palu'],['military','Peta'],['finance','Kantong emas'],['correspondence','Merpati']]){
    await page.locator(`nav [data-panel="${panel}"]`).click();
    assert.ok((await page.locator('#panel-title').textContent()).includes(label));
    assert.equal(await page.locator('#overlay').isVisible(),true);
    if(panel==='governance') assert.equal(await page.locator('tbody tr').count(),47);
    if(panel==='military'){
     await page.waitForFunction(()=>document.querySelector('#map')?.contentDocument?.documentElement?.localName==='svg');
     await page.click('#zoom-in');
     assert.notEqual(await page.locator('#map').evaluate(o=>o.contentDocument.documentElement.getAttribute('viewBox')),'0 0 1920 1080');
     await page.click('#zoom-reset');
     assert.equal(await page.locator('#map').evaluate(o=>o.contentDocument.documentElement.getAttribute('viewBox')),'0 0 1920 1080');
     const point=await page.locator('#map').evaluate(o=>{const r=o.getBoundingClientRect(),scale=Math.min(r.width/1920,r.height/1080);return {x:r.x+(r.width-1920*scale)/2+236.4*scale,y:r.y+(r.height-1080*scale)/2+431.3*scale};});
     await page.mouse.click(point.x,point.y);
     assert.ok((await page.locator('#region-info').textContent()).includes('region-01'));
     const before=await page.evaluate(()=>JSON.stringify(localStorage));
     for(const [name,value] of Object.entries({troops:'4500',w1:'5000',w2:'2100',w3:'1000',a1:'2000',a2:'1000',a3:'3000'}))await page.locator(`#equipment-preview-form [name=${name}]`).fill(value);
     await page.getByRole('button',{name:'Hitung pratinjau'}).click();
     assert.match(await page.locator('#equipment-result').textContent(),/Blok 4.*Senjata: T1 1, T2 2, T3 1, tanpa 0.*Zirah: T1 0, T2 1, T3 3, tanpa 0.*ATK 88.*DEF 71/);
     await page.locator('#equipment-preview-form [name=troops]').fill('10001');
     await page.getByRole('button',{name:'Hitung pratinjau'}).click();
     assert.match(await page.locator('#equipment-result').textContent(),/Tidak dapat menghitung/);
     assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before);
    }
    await page.locator('#close').click();assert.equal(await page.locator('#overlay').isVisible(),false);
   }
   // Interaksi kelima grup SVG asli, bukan hanya tombol fallback HTML.
   for(const [id,label] of [['royal-book','Buku'],['royal-gavel','Palu'],['kingdom-map','Peta'],['royal-treasury','Kantong emas'],['royal-pigeon','Merpati']]){
    await page.locator('#scene').evaluate((o,id)=>o.contentDocument.getElementById(id).dispatchEvent(new MouseEvent('click',{bubbles:true})),id);
    await page.waitForFunction(()=>!document.querySelector('#overlay').hidden);
    assert.ok((await page.locator('#panel-title').textContent()).includes(label));
    await page.locator('#close').click();
   }
   // Ini hanya catatan diplomasi parsial, bukan simulasi kampanye.
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Mulai catatan baru'}).click();
   assert.match(await page.locator('.hud').textContent(),/420\.000.*Legitimasi 25.*Hukum 25.*Diplomasi 25/);
   assert.equal(await page.locator('#scene').evaluate(o=>o.contentDocument.getElementById('royal-pigeon').getAttribute('data-state')),'empty');
   await page.locator('#close').click();
   await page.locator('nav [data-panel="law"]').click();
   await page.locator('#tax-policy-form select').selectOption('tinggi');
   assert.match(await page.locator('#tax-policy-effect').textContent(),/pajak \+15%.*Opinion -3.*kerusuhan \+5/);
   await page.getByRole('button',{name:'Tetapkan kebijakan'}).click();
   assert.match(await page.locator('.hud').textContent(),/Legitimasi 23/);
   assert.match(await page.locator('#tax-policy-current').textContent(),/tinggi.*23/);
   assert.equal(await page.getByRole('button',{name:'Tetapkan kebijakan'}).isDisabled(),true);
   await page.locator('#close').click();
   await page.reload();
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.hud').textContent(),/Legitimasi 23/);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="law"]').click();
   assert.match(await page.locator('#tax-policy-current').textContent(),/tinggi.*23/);
   assert.equal(await page.getByRole('button',{name:'Tetapkan kebijakan'}).isDisabled(),true);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.locator('#mission-form select').selectOption('Kadiri');
   await page.getByRole('button',{name:'Tugaskan diplomat'}).click();
   assert.match(await page.locator('.mission-status').textContent(),/Kadiri/);
   await page.locator('#gift-form select').selectOption('Kadiri');
   await page.locator('#gift-form input').fill('400');
   assert.match(await page.locator('#gift-preview').textContent(),/Transfer 400\.000 koin.*Opinion Kadiri \+6/);
   await page.locator('#gift-form button').click();
   assert.match(await page.locator('.hud').textContent(),/20\.000/);
   assert.equal(await page.locator('#scene').evaluate(o=>o.contentDocument.getElementById('royal-treasury').getAttribute('data-state')),'empty');
   await page.locator('#gift-form input').fill('21');
   await page.locator('#gift-form button').click();
   assert.match(await page.locator('[role=status]').textContent(),/Hadiah tidak dikirim/);
   await page.reload();
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.hud').textContent(),/20\.000/);
   assert.match(await page.locator('.mission-status').textContent(),/Kadiri/);
   await page.getByRole('button',{name:'Panggil diplomat pulang'}).click();
   await page.locator('#mission-form select').selectOption('Mataram');
   await page.getByRole('button',{name:'Tugaskan diplomat'}).click();
   assert.match(await page.locator('.mission-status').textContent(),/Mataram/);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="finance"]').click();
   assert.match(await page.locator('#panel-content').textContent(),/20\.000/);
   assert.match(await page.locator('#panel-content').textContent(),/Kebijakan pajak: tinggi.*belum aktif/);
   assert.match(await page.locator('#panel-content').textContent(),/Prakiraan pajak kota \(bukan pemasukan\)/);
   assert.match(await page.getByRole('row',{name:/^Malang 62/}).textContent(),/52\.560/);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="governance"]').click();
   assert.match(await page.locator('#royal-conversion-form').textContent(),/Batu.*54.*24/);
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Ubah status kota'}).click();
   assert.match(await page.locator('.hud').textContent(),/Legitimasi 13/);
   assert.match(await page.getByRole('row',{name:/^6 Batu Singasari/}).textContent(),/kerajaan.*24/);
   assert.equal(await page.locator('#royal-conversion-form').count(),0);
   await page.locator('#workshop-form select[name=category]').selectOption('zirah');
   await page.locator('#workshop-form select[name=tier]').selectOption('2');
   assert.match(await page.locator('#workshop-preview').textContent(),/maksimum 30 unit.*2 Besi.*1 Batu bara.*cukup untuk 30 unit/);
   assert.match(await page.locator('#panel-content').textContent(),/asumsi playtest: 1.000 Besi dan 200 Batu bara/);
   await page.getByRole('button',{name:'Simpan pilihan bengkel'}).click();
   assert.match(await page.locator('#workshop-status').textContent(),/tersimpan: zirah T2/);
   assert.match(await page.locator('#panel-content').textContent(),/Brawijaya/);
   assert.match(await page.locator('#panel-content').textContent(),/Rakryan Kusuma Jaya/);
   assert.match(await page.locator('#panel-content').textContent(),/Ki Tanu Rasa/);
   assert.match(await page.locator('#panel-content').textContent(),/Kandidat bebas/);
   assert.match(await page.locator('#panel-content').textContent(),/Hidup · dewasa · bebas/);
   assert.match(await page.locator('#panel-content').textContent(),/bertugas di Mataram/);
   assert.match(await page.locator('#panel-content').textContent(),/62/);
   await page.locator('#close').click();
   await page.reload();
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   await page.locator('#close').click();
   await page.locator('nav [data-panel="finance"]').click();
   assert.match(await page.locator('#panel-content').textContent(),/Pilihan bengkel Malang: zirah T2/);
   assert.match(await page.locator('.hud').textContent(),/Legitimasi 13/);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="governance"]').click();
   assert.match(await page.getByRole('row',{name:/^6 Batu Singasari/}).textContent(),/kerajaan.*24/);
   await page.locator('#close').click();
   // Data draft yang rusak tidak menggantikan state yang sedang digunakan.
   await page.evaluate(()=>{const key='jawa1600.campaign-draft.v8';const s=JSON.parse(localStorage.getItem(key));s.date.month=2;localStorage.setItem(key,JSON.stringify(s));});
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('[role=status]').textContent(),/Gagal memuat/);
   assert.match(await page.locator('.hud').textContent(),/20\.000/);
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Pulihkan cadangan'}).click();
   assert.match(await page.locator('.mission-status').textContent(),/Mataram/);
   assert.match(await page.locator('.hud').textContent(),/20\.000/);
   await page.locator('#close').click();
   // Impor satu kali catatan lama tanpa menghapus data lama.
   await page.evaluate(()=>{localStorage.removeItem('jawa1600.campaign-draft.v8');localStorage.setItem('jawa1600.partial-diplomatic-ledger.v1',JSON.stringify({version:1,kind:'partial-diplomatic-ledger',turn:1,date:{year:1500,month:1},gifts:[{target:'Kadiri',amountMilli:40000}]}));});
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.hud').textContent(),/380\.000/);
   assert.notEqual(await page.evaluate(()=>localStorage.getItem('jawa1600.partial-diplomatic-ledger.v1')),null);
   await page.locator('#close').click();
   // Migrasi v7 termasuk konversi dan pajak; sumber tidak dihapus.
   await page.evaluate(async()=>{const raw=await (await fetch('/test/fixtures/draft-v7.json')).text();localStorage.removeItem('jawa1600.campaign-draft.v8');localStorage.setItem('jawa1600.campaign-draft.v7',raw);});
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.hud').textContent(),/400\.000.*Legitimasi 13/);
   assert.notEqual(await page.evaluate(()=>localStorage.getItem('jawa1600.campaign-draft.v7')),null);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="governance"]').click();
   assert.match(await page.getByRole('row',{name:/^6 Batu Singasari/}).textContent(),/kerajaan.*24/);
   await page.locator('#close').click();
   await page.evaluate(()=>localStorage.removeItem('jawa1600.campaign-draft.v7'));
   // Migrasi v6 mempertahankan seluruh keputusan tanpa menghapus sumber.
   await page.evaluate(async()=>{const raw=await (await fetch('/test/fixtures/draft-v6.json')).text();localStorage.removeItem('jawa1600.campaign-draft.v8');localStorage.setItem('jawa1600.campaign-draft.v6',raw);});
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.mission-status').textContent(),/Mataram/);
   assert.match(await page.locator('.hud').textContent(),/400\.000.*Legitimasi 25/);
   assert.notEqual(await page.evaluate(()=>localStorage.getItem('jawa1600.campaign-draft.v6')),null);
   await page.locator('#close').click();
   await page.evaluate(()=>localStorage.removeItem('jawa1600.campaign-draft.v6'));
   // Migrasi data nyata v5 dengan hadiah, misi dan pilihan bengkel.
   await page.evaluate(async()=>{const raw=await (await fetch('/test/fixtures/draft-v5.json')).text();localStorage.removeItem('jawa1600.campaign-draft.v8');localStorage.setItem('jawa1600.campaign-draft.v5',raw);});
   await page.locator('nav [data-panel="correspondence"]').click();
   await page.getByRole('button',{name:'Muat catatan tersimpan'}).click();
   assert.match(await page.locator('.hud').textContent(),/400\.000.*Legitimasi 25.*Hukum 25.*Diplomasi 25/);
   assert.match(await page.locator('.mission-status').textContent(),/Mataram/);
   assert.notEqual(await page.evaluate(()=>localStorage.getItem('jawa1600.campaign-draft.v5')),null);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="finance"]').click();
   assert.match(await page.locator('#panel-content').textContent(),/Pilihan bengkel Malang: zirah T2/);
   await page.locator('#close').click();
   await page.locator('nav [data-panel="law"]').click();
   assert.match(await page.locator('#panel-content').textContent(),/Supremasi Hukum: 25/);
   await page.locator('#close').click();
   // Cadangan v5 juga tetap dapat dipulihkan dari UI setelah migrasi.
   await page.evaluate(()=>{const raw=localStorage.getItem('jawa1600.campaign-draft.v5');localStorage.setItem('jawa1600.campaign-draft.v5.backup',raw);localStorage.removeItem('jawa1600.campaign-draft.v8.backup');localStorage.setItem('jawa1600.campaign-draft.v8','{');});
   await page.locator('nav [data-panel="correspondence"]').click();
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Pulihkan cadangan'}).click();
   assert.match(await page.locator('.mission-status').textContent(),/Mataram/);
   assert.match(await page.locator('.hud').textContent(),/400\.000.*Legitimasi 25/);
   await page.locator('#close').click();
   assert.deepEqual(errors,[]);
   await page.close();
  }
 } finally {await browser.close();}
 console.log('UI development: 5 panel, SVG asli, peta, zoom dan layout portrait/landscape diuji.');
})().catch(e=>{console.error(e);process.exit(1);});
