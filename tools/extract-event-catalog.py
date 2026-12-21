import re,json
# Requires pypdf: python -m pip install pypdf
from pypdf import PdfReader
r=PdfReader('docs/konsep-kerajaan-jawa.pdf')
def pages(a,b,layout=False):
 out=[]
 for n in range(a,b+1):
  text=r.pages[n-1].extract_text(extraction_mode='layout' if layout else 'plain') or ''
  text=re.sub(r'^.*KONSEP GAME SIMULASI KERAJAAN.*\n','',text,flags=re.M)
  text=re.sub(r'^.*Naskah kerja terintegrasi\s*\|\s*\d+.*\n','',text,flags=re.M)
  text=re.sub(r'^\s*(?:NASKAH SUMBER LAMA\s*\|.*|ATURAN REVISI\s*·.*|KONSEP KERAJAAN JAWA\s*\|.*|ID\s+Narasi dan syarat tambahan.*)\s*$', '',text,flags=re.M)
  out.append(f'\n\u0001PAGE:{n}\u0001\n'+text)
 return ''.join(out)
def extract(a,b,pat,end):
 text=pages(a,b); starts=list(re.finditer(pat,text,re.M));out=[]
 for i,m in enumerate(starts):
  stop=starts[i+1].start() if i+1<len(starts) else len(text)
  chunk=text[m.end():stop]
  if i==len(starts)-1:
   term=re.search(end,chunk,re.M)
   if term: chunk=chunk[:term.start()]
  refs=[int(n) for n in re.findall(r'\x01PAGE:(\d+)\x01',text[:m.start()])]
  first=refs[-1]; last=first
  inside=[int(n) for n in re.findall(r'\x01PAGE:(\d+)\x01',chunk)]
  if inside: last=inside[-1]
  chunk=re.sub(r'\x01PAGE:\d+\x01','',chunk)
  chunk=re.sub(r'\n[ \t]*\n+', '\n', chunk).strip()
  chunk=re.sub(r'[ \t]+\n','\n',chunk)
  out.append((m.group(1),m.group(2).strip(),first,last,chunk))
 return out
all=[]
for a,b,end in [(39,55,r'^17\.4 '),(93,98,r'^3\. Tabel Flag Baru')]:
 x=extract(a,b,r'^Event (\d{2}) — ([^\n]+)',end)
 print('dom',len(x),[i[0] for i in x]);all += [dict(id='DOM-'+n,title=title,category='domestik' if int(n)<=50 else 'ekonomi',pages=list(range(first,last+1)),sourceText=body) for n,title,first,last,body in x]
x=extract(64,89,r'^(AR-\d{3}) — ([^\n]+)',r'^REKAPITULASI 50 EVENT')
print('ar',len(x),[i[0] for i in x]);all += [dict(id=n,title=title,category='aristokrat',pages=list(range(first,last+1)),sourceText=body) for n,title,first,last,body in x]
text=pages(61,63,True); ms=list(re.finditer(r'^\s*(WB-\d\d)\s+([^\n]+)',text,re.M)); print('wb',len(ms))
for i,m in enumerate(ms):
 stop=ms[i+1].start() if i+1<len(ms) else len(text)
 body=(m.group(2)+'\n'+text[m.end():stop]).strip();body=re.split(r'\n\s*Batas durasi:',body)[0]
 refs=[int(n) for n in re.findall(r'\x01PAGE:(\d+)\x01',text[:m.start()])];inside=[int(n) for n in re.findall(r'\x01PAGE:(\d+)\x01',body)];pg=refs[-1]
 body=re.sub(r'\x01PAGE:\d+\x01','',body).strip()
 # Text is a PDF table: preserve columns rather than falsely assigning effects.
 all.append(dict(id=m.group(1),title='Event Barat '+m.group(1),category='barat',pages=[pg],sourceText=body))
price=[('Permintaan mendadak','Kebutuhan komoditas yang sama tidak terpenuhi selama 3 turn; harga naik 20–35% selama 2–3 turn. Opinion kota −5 jika kebutuhan tetap gagal dipenuhi.'),('Pasokan membanjir','Panen raya atau impor besar; harga beras, jagung, tebu, atau daun herbal turun 15–30% selama 2 turn, tanpa melampaui harga minimum; stok bertambah.'),('Rumor kelangkaan','Flag Rumor aktif di kota pelabuhan; komoditas yang dirumorkan naik 25%, lalu koreksi −10%, selama 3 turn.'),('Jalur tertutup','Perang, banjir, atau kerusakan jalan menutup jalur dagang; komoditas yang biasa masuk naik 20% selama 2–4 turn. Bila pasokan turun, harga hanya boleh naik.'),('Selera pasar berubah','Kota memiliki bangunan mewah dan transaksi barang mewah; harga perhiasan, kain sutera dan dupa naik 10–25% selama 3–5 turn, tanpa mengubah produksi.'),('Penimbunan kembali','Harga di atas 125% harga dasar selama 2 turn dan opsi sita dipilih; harga komoditas turun 15% setelah stok dilepas selama 2 turn. Tanpa sita tidak turun otomatis.'),('Perang besar','Perang aktif lebih dari 3 turn; harga besi, batu bara, senjata dan zirah naik 10–35% selama perang dan 2 turn berikutnya, tetap dibatasi minimum/maksimum.'),('Pasar internasional sepi','Dua pelayaran berturut-turut gagal menjual mayoritas muatan; harga komoditas ekspor turun 10% selama 2 turn, hanya untuk barang yang diperdagangkan keluar.')]
for i,(title,body) in enumerate(price,1):all.append(dict(id=f'HARGA-{i:02}',title=title,category='harga',pages=[139],sourceText=body+'\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional.'))
assert len(all)==155 and len({x['id'] for x in all})==155
with open('src/event-catalog.js','w') as f:
 f.write('// Katalog referensi dari PDF yang disertakan; ini bukan implementasi aturan event.\n')
 f.write('// ID DOM dan HARGA adalah ID teknis lokal; nomor halaman menunjuk PDF fisik.\n')
 f.write('export const EVENT_CATALOG = Object.freeze('+json.dumps(all,ensure_ascii=False,indent=1)+'.map(event=>Object.freeze({...event,pages:Object.freeze(event.pages)})));\n')
