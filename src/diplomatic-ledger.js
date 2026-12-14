// Catatan parsial Januari 1500, BUKAN state kampanye lengkap.
// Kas: PDF h.112–113; Opinion asing terhadap Singasari: h.113–114.
// Hanya hadiah yang bisa dicatat. Turn tidak dapat dimajukan.
import {giveMoney} from './diplomacy-system.js';

export const PLAYER = 'Singasari';
export const FOREIGN_KINGDOMS = Object.freeze(['Kadiri','Kanjuruhan','Kahuripan','Jenggala','Mataram','Kalingga']);
const START = Object.freeze({Singasari:420000,Kadiri:340000,Kanjuruhan:310000,Kahuripan:390000,Jenggala:280000,Mataram:520000,Kalingga:360000});
const OPINION = Object.freeze({Kadiri:58,Kanjuruhan:57,Kahuripan:60,Jenggala:55,Mataram:56,Kalingga:59});
export const LEDGER_KEY = 'jawa1600.partial-diplomatic-ledger.v1';
const MAX_GIFTS = 10000;

export function initialLedger() {
 return {version:1,kind:'partial-diplomatic-ledger',turn:1,date:{year:1500,month:1},gifts:[]};
}
function initialDiplomacy() {
 return {kingdoms:Object.fromEntries(Object.entries(START).map(([id,coinsMilli])=>[id,{coinsMilli}])),
   relations:Object.fromEntries(FOREIGN_KINGDOMS.map(id=>[id,{[PLAYER]:OPINION[id]}])),lastGiftBonus:{}};
}
function exactKeys(object,keys) {
 return object && typeof object==='object' && !Array.isArray(object) && Object.keys(object).length===keys.length && keys.every(k=>Object.hasOwn(object,k));
}
// Rekonstruksi transaksi dari awal untuk menolak saldo/opinion/tanggal yang dimanipulasi.
export function readLedger(ledger) {
 if (!exactKeys(ledger,['version','kind','turn','date','gifts']) || ledger.version!==1 || ledger.kind!=='partial-diplomatic-ledger' || ledger.turn!==1 || !exactKeys(ledger.date,['year','month']) || ledger.date.year!==1500 || ledger.date.month!==1 || !Array.isArray(ledger.gifts) || ledger.gifts.length>MAX_GIFTS) throw new Error('format catatan diplomasi tidak valid');
 let state=initialDiplomacy();
 for (const gift of ledger.gifts) {
  if (!exactKeys(gift,['target','amountMilli']) || !FOREIGN_KINGDOMS.includes(gift.target) || !Number.isSafeInteger(gift.amountMilli) || gift.amountMilli<=0) throw new Error('transaksi tidak valid');
  state=giveMoney(state,{sender:PLAYER,target:gift.target,amountMilli:gift.amountMilli,turn:1}).state;
 }
 return state;
}
export function recordGift(ledger,target,amountMilli) {
 readLedger(ledger);
 if (ledger.gifts.length>=MAX_GIFTS) throw new Error('batas catatan tercapai');
 const next=structuredClone(ledger);next.gifts.push({target,amountMilli});readLedger(next);return next;
}
export function saveLedger(storage,ledger) {
 readLedger(ledger);const json=JSON.stringify(ledger);readLedger(JSON.parse(json));storage.setItem(LEDGER_KEY,json);
}
export function loadLedger(storage) {
 const raw=storage.getItem(LEDGER_KEY);if(raw===null)return null;
 let ledger;try{ledger=JSON.parse(raw);}catch{throw new Error('catatan rusak: JSON tidak valid');}
 readLedger(ledger);return ledger;
}
