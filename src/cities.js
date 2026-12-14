// PDF revisi, halaman fisik 11–12. ID yang dihapus tidak digunakan ulang.
const rows = [
  [1,'Yogyakarta','Mataram','kerajaan',34,100,true],
  [2,'Surakarta','Mataram','kadipaten',12,35,false],
  [3,'Klaten','Mataram','otonom',13,50,false],
  [5,'Malang','Singasari','kerajaan',36,100,true],
  [6,'Batu','Singasari','kadipaten',11,35,false],
  [7,'Pasuruan','Singasari','otonom',14,50,false],
  [9,'Surabaya','Singasari','kerajaan',20,100,false],
  [10,'Kediri','Kadiri','kerajaan',35,100,true],
  [11,'Blitar','Kadiri','kadipaten',12,35,false],
  [12,'Madiun','Kadiri','otonom',12,50,false],
  [14,'Jombang','Kadiri','kadipaten',10,35,false],
  [15,'Denpasar','Kanjuruhan','kerajaan',33,100,true],
  [16,'Banyuwangi','Kanjuruhan','otonom',15,50,false],
  [17,'Jember','Kanjuruhan','kadipaten',12,35,false],
  [19,'Sidoarjo','Kahuripan','kerajaan',32,100,true],
  [20,'Lamongan','Kahuripan','kadipaten',11,35,false],
  [21,'Tuban','Kahuripan','otonom',14,50,false],
  [23,'Bangkalan','Kahuripan','kadipaten',10,35,false],
  [24,'Semarang','Jenggala','kerajaan',31,100,true],
  [25,'Demak','Jenggala','kadipaten',12,35,false],
  [26,'Purwodadi','Jenggala','otonom',11,50,false],
  [28,'Pati','Jenggala','kadipaten',13,35,false],
  [29,'Jepara','Kalingga','kerajaan',30,100,true],
  [30,'Tegal','Kalingga','otonom',12,50,false],
  [31,'Banyumas','Kalingga','kadipaten',11,35,false],
];
export const CITIES = Object.freeze(rows.map(([id,name,kingdom,status,npd,sharePercent,capital]) =>
  Object.freeze({id,name,kingdom,status,npd,sharePercent,capital})));
export const RETIRED_CITY_IDS = Object.freeze([4,8,13,18,22,27,32]);
