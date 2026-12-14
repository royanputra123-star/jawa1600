// Sumber Bab 22.2.4, PDF halaman fisik 134–135; dipertahankan revisi h. 11.
// Nama/umur/K kepala tidak dicantumkan dalam tabel; ID saja bukan data karakter lengkap.
const rows = [
 [1,'Sukodono',5,3,'Beras',1033],[2,'Tlogomas',5,2,'Kayu',1034],
 [3,'Junrejo',6,2,'Wol',1035],[4,'Kejapanan',7,2,'Tebu',1036],
 [5,'Nglegok',11,2,'Beras',1037],[6,'Wates',10,3,'Jagung',1038],
 [7,'Pagu',10,2,'Beras',1039],[8,'Menganti',19,3,'Beras',1040],
 [9,'Krian',19,2,'Kayu',1041],[10,'Deket',20,2,'Daging',1042],
 [11,'Mranggen',24,3,'Beras',1043],[12,'Sayung',25,2,'Jagung',1044],
 [13,'Gubug',26,2,'Batu bara',1045],[14,'Tahunan',29,3,'Kayu',1046],
 [15,'Mlonggo',29,2,'Beras',1047],[16,'Bangsri',29,2,'Jagung',1048],
 [17,'Gamping',1,3,'Beras',1049],[18,'Wedi',3,2,'Daun herbal',1050],
 [19,'Kartasura',2,2,'Kayu',1051],[20,'Mengwi',15,2,'Daging',1052],
 [21,'Rogojampi',16,2,'Dupa',1053],[22,'Sumbersari',17,2,'Beras',1054],
];
export const VILLAGES = Object.freeze(rows.map(([id,name,parentCityId,baseTax,product,headId]) =>
 Object.freeze({id,name,parentCityId,baseTax,product,headId})));
