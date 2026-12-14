const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined});
 try{
  for(const viewport of [{width:1280,height:720},{width:390,height:844}]){
   const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/web/',{waitUntil:'load'});
   await page.waitForFunction(()=>document.querySelector('#scene').contentDocument?.documentElement?.localName==='svg');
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
    }
    await page.locator('#close').click();assert.equal(await page.locator('#overlay').isVisible(),false);
   }
   // Interaksi aset asli: klik grup objek di SVG, bukan hanya tombol fallback HTML.
   await page.locator('#scene').evaluate(o=>o.contentDocument.querySelector('#royal-book').dispatchEvent(new MouseEvent('click',{bubbles:true})));
   await page.waitForFunction(()=>!document.querySelector('#overlay').hidden);
   assert.ok((await page.locator('#panel-title').textContent()).includes('Buku'));
   assert.deepEqual(errors,[]);
   await page.close();
  }
 } finally {await browser.close();}
 console.log('UI development: 5 panel, SVG asli, peta, zoom dan layout portrait/landscape diuji.');
})().catch(e=>{console.error(e);process.exit(1);});
