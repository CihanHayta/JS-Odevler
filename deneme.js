// function merhaba(isim) {
//   console.log("Merhaba dünya!",`${isim}`);
// }

// merhaba("cihan");

// function topla(a,b){
//     return a+b;
// }

// console.log(topla(25,52));

// function yasHesapla(yas){
//     return yas - 2025
// }

// console.log(yasHesapla(2000));

// function topla(a,b){
//     return a + b
// }

// function carp (a,b){
//     return a*b
// }
// //? once topladik cunku parenten ici ilk ,ncelikli sonra carptik //

// let sonuc = carp(topla(5,2),10)

// console.log(sonuc);

// const islem =function (a,b,operaor){
//     if(operaor === "+")
//         return a+b;

//     if(operaor === "-")
//         return a-b;

//     return "yok bisi"
// }

// console.log(islem(23,11,"-"));

// //!ic ice fonsyionlar
// function topla (a,b){
//     return a +b
// }

// function karesiniTopla(a,b){
//     const toplam= topla(a,b);

//     return toplam * toplam
// }

// console.log(karesiniTopla(4,4));

// function ucgenAlani(a, h) {
//   alan = (a * h) / 2
//   return alan;
// }

// console.log(ucgenAlani(24,44));

// const randomsayi=function(a,b){
//    let rast= Math.floor(Math.random() * (b - a + 2)) + a;;
//     return rast
// }

// console.log(randomsayi(1,29));

// function faktoriyel(n){

//     let sonuc=1;

//     for(let i =1; i<=n; i++){
//         sonuc *=i
//     }

//     return sonuc;
// }

// console.log(faktoriyel(5));

// function faktor(n){
//     let sonuc=1

//     for(let i =1; i<=n;i++){
//         sonuc *=i
//     }

//     return sonuc
// }

// console.log(faktor(24));

// function toplam(n){
//     //!block scope
//     let sonuc=0
//     for(let i =1;i<=n;i++){
//         sonuc +=i
//     }

//     return sonuc
// }

// console.log(toplam(3));

// function carpim(sayi){
//     let sonuc = 1

//     for(let i=1;i<=sayi;i++){
//         sonuc *=i;

//         console.log(sonuc,"tek tek");

//     }

//     return sonuc;
// }

// console.log(carpim(12));

// function tahminGame(tahminsayi) {
//   let sayi = Math.floor(Math.random() * 10) + 1;
//   let hak = 3;

//   for (let i = 0; i < tahminsayi.length && hak > 0; i++) {
//     let tahmin = tahminsayi[0];

//     console.log(tahmin,"tahmin sayisinin[0]");

//     if (tahmin < 1 || tahmin > 10) {
//       console.log("1-10 arasi sayi gir");
//       continue;
//     }

//     if (tahmin === tahminsayi) {
//       console.log("tebriker");
//     } else {
//       hak--;
//       console.log("yanlis kalan hakkiniz" + hak);
//     }
//   }

//   if(hak=== 0){
//     console.log("hak kalmadi");

//   }

// }

// tahminGame([2]);

// function tahminoyunu(tahmin) {
//   let sayi = Math.floor(Math.random() * 10) + 1;
//   let hak = 5;

//   for (let i = 0; i <= tahmin.length && hak>0; i++) {
//     let tahminsayi = tahmin[i];

//     if (tahminsayi > 10) {
//       console.log("10dan kucuk sayi gir");
//       continue;
//     }

//     if (tahminsayi === sayi) {
//       console.log("tebrikler");
//       return;
//     } else {
//       hak--;
//       console.log("tekrar deneyin kalan" + hak);
//     }
//   }

//   if (hak == 0) {
//     console.log("hakkiniz kalmadi");
//   }
// }

// tahminoyunu([2,3,4,5,6]);

// let sayi = 55;
// for (let i = 2; i <= Math.sqrt(sayi); i++) {
//     console.log(i); // i = 2,3,4
// }

// function buyuk(dizi){
//     return Math.max(...dizi);
// }

// console.log(buyuk([5,55,3,44]));

// function dizitopla(dizi){
//     return dizi.reduce((toplam,sayi)=>toplam +sayi,0)
// }

// console.log(dizitopla([2,343,43,43,43,1]));

// function asalMi(sayi) {
//   if (sayi < 2) return false;

//   for (let i = 2; i <= Math.sqrt(sayi); i++) {
//     if (sayi % i === 0) return false;
//   }
//   return true
// }

// console.log(asalMi(7));

// function tekmiciftmi(sayi){

//     if(sayi % 2 ===0){
//         console.log("cift");

//     }else{
//         console.log("tel");

//     }

// }

// tekmiciftmi(1)

// function yasfiltele(kisiler,yas){
//     return kisiler.filter(kisi=>kisi.yas>=yas);
// }

// const kullanici=[
//     {isim:"mehmet",yas:18},
//     {isim:"adem",yas:28},
//     {isim:"mert",yas:48},

// ]

// console.log(yasfiltele(kullanici,18));

// function cinsiyet(insan,cins){

//     return insan.filter((insan=>insan.cinst === "kadin"));
// }

// const people=[
//     {isim:"ayten",cinst:"kadin"},
//     {isim:"zeyneb",cinst:"kadin"},
//     {isim:"cihan",cinst:"erkek"},
//     {isim:"funda",cinst:"kadin"}
// ]

// console.log(cinsiyet(people,"kadin"));

// const ucuzMU = function (phone, ucret) {
//   return phone.filter((tel)=> tel.price> ucret);
// };

// const telefon = [
//   { marka: "iphone14", price: 20000 },
//   { marka: "iphone12", price: 20000 },
//   { marka: "iphone17", price: 50000 },
//   { marka: "iphone16", price: 15000 },
// ];
// console.log("sasas");

// console.log(ucuzMU(telefon, 20000));

// const pahaliTelefonlar = ucuzMU(telefon, 20000);
// console.log("Pahalı Telefonlar:", pahaliTelefonlar);

// function urunlistele(list,fiyatmax){

//     return list.filter((urun=>{
//         const stok= urun.stok >0;
//         const uygunfiyat=urun.fiyat>=fiyatmax;

//         return stok && uygunfiyat
//     }))
// }

// const maxfiyat=2000;
// const listenenurun=urunlistele(urunler,maxfiyat);

// console.log(listenenurun);

// const urunler = [
//     { id: 101, ad: "Laptop", fiyat: 15000, stok: 5 },
//     { id: 102, ad: "Klavye", fiyat: 450, stok: 0 }, // Stok yok, elenecek
//     { id: 103, ad: "Monitör", fiyat: 8000, stok: 12 },
//     { id: 104, ad: "Mousepad", fiyat: 150, stok: 20 },
//     { id: 105, ad: "Webcam", fiyat: 12000, stok: 3 } // Fiyat limiti aşabilir
// ];

// const hazirurunler=function(urunlistesi,minFiyat){

//   return  urunlistesi.filter((urun)=>{
//         let stokVar=urun.stok>0;
//         let uygunfiyat=urun.fiyat>=minFiyat;

//         return stokVar && uygunfiyat;
//     })

// }

// console.log(hazirurunler(urunler,450));

// const kullanicilar = [
//     { id: 1, ad: "Ayşe", aktif: true, yetkiSeviyesi: 3 }, // Yetkili
//     { id: 2, ad: "Burak", aktif: false, yetkiSeviyesi: 5 }, // Aktif değil, elenmeli
//     { id: 3, ad: "Can", aktif: true, yetkiSeviyesi: 1 }, // Yetki seviyesi düşük, elenmeli
//     { id: 4, ad: "Deniz", aktif: true, yetkiSeviyesi: 5 }, // Yetkili
//     { id: 5, ad: "Ece", aktif: true, yetkiSeviyesi: 2 }
// ];

// function yetkiliPerson(kullanici,minYetkisev){
//     return kullanici.filter((kullanan=>{

//         const aktif= kullanan.aktif=== true;
//         const yetkiliKullanan=kullanan.yetkiSeviyesi >= minYetkisev;
//         return aktif && yetkiliKullanan
//     }))
// }

// const gerekliseviye=3;
// const yetkiliPersoneller=yetkiliPerson(kullanicilar,gerekliseviye);

// console.log(`yetki seviyes ${gerekliseviye} ve ustu olan kullamnicilar`);

// console.log(yetkiliPersoneller);

// const kullanicilar = [
//     {isim: "Ali", yas: 18},
//     {isim: "Ayşe", yas: 25},
//     {isim: "Mehmet", yas: 15}
// ];

// function kullaniciBUl(kullanicilar,isim){
//     return kullanicilar.find(
//         kisi=> kisi.isim.toLowerCase() === isim.toLowerCase()
//     );
// }

// console.log(kullaniciBUl(kullanicilar,"ali"));

// const urunler = [
//     { id: 101, ad: "Laptop Pro", fiyat: 15000 },
//     { id: 105, ad: "4K Monitör", fiyat: 8000 },
//     { id: 109, ad: "Ergonomik Klavye", fiyat: 1200 },
//     { id: 112, ad: "Kablosuz Mouse", fiyat: 450 }
// ];

// function urunIdBul(urunliste,arananad){
//     return urunliste.find(
//         urun=>urun.ad.toLowerCase() === arananad.toLowerCase()
//     )
// }

// arananad="4K monitör"

// console.log(urunIdBul(urunler,arananad));

// function adimYazdir() {
//     console.log("Adım atıldı!");
// }

// // Her 5 saniyede bir çalışacak (5000 ms)
// setInterval(adimYazdir, 5000);

// // Debounce fonksiyonu
// function debounce(func, delay) {
//     let timeout;
//     return function(...args) {
//         clearTimeout(timeout); // önceki beklemeyi iptal et
//         timeout = setTimeout(() => {
//             func.apply(this, args); // fonksiyonu çalıştır
//         }, delay);
//     }
// }

// // Adımı yazdıran fonksiyon
// function adimYazdir(adim) {
//     console.log("Adım " + adim);
// }

// // Debounce ile sarmala (1 saniye beklemeden yazmasın)
// const adimYazdirDebounce = debounce(adimYazdir, 1000);

// let adimSayisi = 1;

// // Her 5 saniyede bir fonksiyonu çağır
// setInterval(() => {
//     adimYazdirDebounce(adimSayisi);
//     adimSayisi++;
// }, 20000);

// const urunler = [
//   {isim: "Elma", fiyat: 10},
//   {isim: "Muz", fiyat: 20},
//   {isim: "Armut", fiyat: 15}
// ];

// // const toplamfiyat = urunler.reduce((acc,urun)=> acc + urun.fiyat,0);
// const toplamFiyat = urunler.reduce((acc, urun) => acc + urun.fiyat, 0);

// console.log(toplamFiyat);

//! Array’i Obje’ye Çevirme REDUCE from diziyi [] to {} //

// const isimler = ["Ali", "Ayşe", "Mehmet"];

// const isimObjesi=isimler.reduce((acc,isim)=>{
//     acc[isim]=isim.length;

//     return acc
// },{})

// console.log(isimObjesi);

// const carpim=(sayi)=>{

//     let sonuc = sayi * 2

//     return sonuc

// }

// console.log(carpim(23));

// const tanitim=(ad,yas)=>{

//     return {ad,yas}
// }

// console.log(tanitim("cihan","25"));

// const sayilar = [2, 4, 5, 6, 7, 8];

// const newsayi = [];

// for (let i = 0; i < sayilar.length; i++) {
//   let sonuc = sayilar[i] * 3;

//   newsayi.push(sonuc);
// }

// console.log(newsayi);

// const yeni = sayilar.map(sayi=>sayi *5)

// console.log(yeni);

// const sayilar = [10, 20, 30, 40, 50];

// const yeni =sayilar.map(sayi=> (sayi) / 2)

// console.log(yeni);

// const kelimeler = ["JavaScript", "Arrow", "Function", "Hayta"];

// const kelime= kelimeler.map(word=>word.length)

// console.log(kelime);

// const sayilar = [3, 6, 7, 12, 15, 20];

// const cift= sayilar.filter(sayi=>sayi % 2 ===0)

// console.log(cift);

// const isimler = ["Ali", "Veli", "Ayşe", "Fatma"];

// const eklendi =isimler.map(isim=>isim + "!")

// console.log(eklendi);

// const sayilar = [1, 2, 3, 4, 5];

// const cikti= sayilar.map(sayi=>(sayi ** 3) + 2)

// console.log(cikti);

// const sayilar = [1, 2, 3, 4, 5, 6];

// const sonuc= sayilar
// .map(sayi=>sayi *2)
// .filter(sayi => sayi>5);

// console.log(sonuc);

// const sayilar = [2, 3, 4, 5, 6, 7, 8];

// const cikti = sayilar.map((sayi) => sayi * sayi).filter((sayi) => sayi < 50);

// console.log(cikti);

//!!

// const kelimeler = ["elma", "armut", "çilek", "muz", "karpuz"];

// const cikti =kelimeler
// .map(kelime=>kelime.toLocaleUpperCase())
// .filter(kelime=> kelime.length >= 5)
// console.log(cikti);

// const sayilar = [12, 7, 9, 20, 15, 6];

// const cikti= sayilar
// .map(sayi=> sayi /2 )
// .filter(sayi => sayi % 2 ===0 )

// console.log(cikti);

// const sayilar = [12, 7,323,323,111,11, 9, 20, 15, 6];

// const cikti = sayilar
// .map(sayi=>sayi /2)
// .filter(sayi => sayi % 2 ===0)

// console.log(cikti);

// const urunler = [
//   { isim: "Elma", fiyat: 10 },
//   { isim: "Armut", fiyat: 15 },
//   { isim: "Muz", fiyat: 8 },
//   { isim: "Karpuz", fiyat: 25 }
// ];

// const cikti = urunler
// .map(urun=> ({...urun,fiyat: urun.fiyat * 0.9}))
// .filter(urun=>urun.fiyat >5)
// console.log(cikti);

// const ogrenciler = [
//   { isim: "Ali", not: 70 },
//   { isim: "Veli", not: 85 },
//   { isim: "Ayşe", not: 60 },
//   { isim: "Fatma", not: 90 }
// ];

// const cikti =ogrenciler
// .map(ogrenci=>({...ogrenci, not:ogrenci.not + 5}))
// .filter(ogrenci=>ogrenci.not>80)
// console.log(cikti);

// const kitaplar = [
//   { isim: "Matematik", sayfa: 120 },
//   { isim: "Fizik", sayfa: 90 },
//   { isim: "Kimya", sayfa: 150 },
//   { isim: "Biyoloji", sayfa: 80 }
// ];

// const cikti = kitaplar
// .map(kitap=>({...kitap,isim:kitap.isim + " -guncel"}))
// .filter(kitap=>kitap.sayfa>100)

// console.log(cikti);

// const kitaplar = [
//   { isim: "Matematik", sayfa: 120 },
//   { isim: "Fizik", sayfa: 90 },
//   { isim: "Kimya", sayfa: 150 },
//   { isim: "Biyoloji", sayfa: 130 }
// ];

// const cikti = kitaplar
// .map(kitap=>({...kitap,isim:kitap.isim.toUpperCase(),sayfa:kitap.sayfa + 20}))
// .filter(kitap=>kitap.sayfa>=140)

// console.log(cikti);

// const urunler = [
//   { isim: "Kalem", stok: 5, fiyat: 2 },
//   { isim: "Defter", stok: 0, fiyat: 10 },
//   { isim: "Silgi", stok: 10, fiyat: 1 },
//   { isim: "Kitap", stok: 2, fiyat: 20 }
// ];

// const cikti= urunler
// .map(urun=>({...urun,fiyat:(urun.fiyat * 1.2)}))
// .filter(urun=>urun.stok>0)

// console.log(cikti);

// const ogrenciler = [
//   { isim: "Ali", notlar: [70, 80, 90] },
//   { isim: "Veli", notlar: [50, 60, 70] },
//   { isim: "Ayşe", notlar: [90, 95, 100] },
//   { isim: "Fatma", notlar: [60, 65, 70] }
// ];

// const cikti= ogrenciler
// .map(ogrenci=>({
//     isim:ogrenci.isim.toUpperCase(),
//     ortaama:ogrenci.notlar.reduce((toplam,eleman)=>toplam +eleman ,0) / ogrenci.notlar.length
// }))

// console.log(cikti);

// const calisanlar = [
//   { isim: "Ali", maas: 3000, yil: 2 },
//   { isim: "Veli", maas: 2500, yil: 5 },
//   { isim: "Ayşe", maas: 4000, yil: 1 },
//   { isim: "Fatma", maas: 3500, yil: 6 }
// ];

// const cikt = calisanlar
// .map(calisan=>({
//     ...calisan,maas:calisan.maas + 100,
//     isim:calisan.isim.toUpperCase()
// }))
// .filter(calisan=>calisan.yil>3)

// console.log(cikt);

// const ogrenciler = [
//   { isim: "Ali", notlar: [70, 80, 90] },
//   { isim: "Veli", notlar: [50, 60, 70] },
//   { isim: "Ayşe", notlar: [90, 95, 100] }
// ]

// const cikti = ogrenciler
// .map(ogrenci=>({
//     ...ogrenci, ortalama:ogrenci.notlar.reduce((a,b)=> a+b,0)
// }))
// .filter(ogrenci=>ogrenci.ortalama>200)

// console.log(cikti);

// const urunler = [
//   { isim: "Kalem", fiyatlar: [2, 3, 2.5] },
//   { isim: "Defter", fiyatlar: [10, 12, 11] },
//   { isim: "Silgi", fiyatlar: [1, 1.2, 0.8] },
//   { isim: "Kitap", fiyatlar: [20, 25, 22] }
// ];

// const cikti = urunler
// .map(urun=>({
//     isim:urun.isim,
//     toplam:urun.fiyatlar.reduce((a,b)=>a+b,0)
// }))
// .filter(urun=>urun.toplam>30)

// console.log(cikti);

// const ogrenciler = [
//   { isim: "Ali", notlar: [70, 80, 90] },
//   { isim: "Veli", notlar: [50, 60, 70] },
//   { isim: "Ayşe", notlar: [90, 95, 100] },
//   { isim: "Fatma", notlar: [60, 65, 70] },
// ];

// const cikti=ogrenciler
// .map(ogrenci=>({

//     isim:ogrenci.isim,
//     ortalama:ogrenci.notlar.reduce((a,b)=>a+b,0)/ogrenci.notlar.length,
//     durum: ogrenci.notlar.reduce((a,b)=>a+b,0)/ogrenci.notlar.length >= 80 ? "basarili" : "basarisiz"
// }))
// .filter(ogrenci=>ogrenci.durum === "basarili")

// console.log(cikti);

// const cikti = ogrenciler
//   .map((ogrenci) => {

//     const ortlama = ogrenci.notlar.reduce((a, b) => a + b, 0) / ogrenci.notlar.length;

//     return {
//       isim: ogrenci.isim,
//       ortalama: ortlama,
//       durum: ortlama >= 80 ? "basarili" : "basarisiz",
//     };
//   })
//   .filter((ogrenci) => ogrenci.durum === "basarili");

// console.log(cikti);

// const calisanlar = [
//   { isim: "Ali", projeler: [20, 80, 90] },
//   { isim: "Veli", projeler: [10, 60, 70] },
//   { isim: "Ayşe", projeler: [30, 95, 100] },
//   { isim: "Fatma", projeler: [40, 65, 70] },
// ];

// const cikti = calisanlar.map((calisan) => {
//   //! degisken (const-let) yazcaksak map icinde muhakka return sart //
//   const ortalama = parseInt(
//     calisan.projeler.reduce((a, b) => a + b, 0) / calisan.projeler.length
//   );

//   return {
//     isim: calisan.isim.toUpperCase(),
//     ortalama: ortalama,
//     durum:ortalama>60 ? "Basarili" : "Basarisiz"
//   };
// })
// .filter(calisan=>calisan.durum=== "Basarili")

// console.log(cikti);

// const urunler = [
//   { isim: "Kalem", satislar: [2, 3, 5] },
//   { isim: "Defter", satislar: [0, 1, 2] },
//   { isim: "Silgi", satislar: [10, 15, 20] }
// ];

// const cikti = urunler
// .map(urun=>{
//     const satis=urun.satislar.reduce((a,b)=>a+b,0)
//     return{
//         urun:urun.isim,
//         toplamSatis:satis,
//         SatisDurumu:satis > 10 ? "Iyi satis" : "Az Satis",
//     }

// })
// .filter(urun=>urun.SatisDurumu ==="Iyi satis")
// console.log(cikti);

// const takimlar = [
//   {
//     ad: "A Takımı",
//     oyuncular: [
//       { isim: "Ali", skorlar: [10, 20, 30] },
//       { isim: "Veli", skorlar: [5, 15, 25, 35] },
//     ],
//   },
//   {
//     ad: "B Takımı",
//     oyuncular: [
//       { isim: "Ayşe", skorlar: [50, 40, 30] },
//       { isim: "Fatma", skorlar: [20, 20, 10] },
//     ],
//   },
// ];

// const tumoyuncu = takimlar.map((takim) => takim.oyuncular).flat();

// const cikti = tumoyuncu.map((oyuncu) => {
// //   const ortalama =oyuncu.skorlar.reduce((a, b) => a + b, 0) /oyuncu.skorlar.length;
//    const ort = oyuncu.skorlar.reduce((toplam, s) => toplam + s, 0) / oyuncu.skorlar.length;

//   return {};
// });

// const urunler = [
//   { ad: "Telefon", fiyat: 10000 },
//   { ad: "Tablet", fiyat: 7000 },
//   { ad: "Kulaklık", fiyat: 1000 }
// ];

// const cikti =urunler.map(urun=>{

//     return {
//         ad:urun.ad,
//         fiyat:urun.ad === "Telefon" ? urun.fiyat * 1.15 : parseInt(urun.fiyat * 1.10)
//     }
// })

// console.log(cikti);

// const pozisyonlar = [
//   { ad: "Mehmet", role: "developer", maas: 45000 },
//   { ad: "Ayşe", role: "designer", maas: 30000 },
//   { ad: "Selim", role: "developer", maas: 50000 }
// ];

// const cikti = pozisyonlar.filter(pozisyon=>pozisyon.role ==="developer" && pozisyon.maas > 45000);

// console.log(cikti);

// const takimlar = [
//   { isim: "Ali", skorlar: [10, 20, 30] },
//   { isim: "Veli", skorlar: [40, 50, 60] },
//   { isim: "Ayşe", skorlar: [15, 25, 35] }
// ];

// const cikti = takimlar.map(takim=>{

//     const ortlama = takim.skorlar.reduce((a,b)=>a+b,0) / takim.skorlar.length

//     return{
//         ad:takim.isim,
//         ortlama:ortlama
//     }

// }).filter(takim=>takim.ortlama>30)

// console.log(cikti);

// const hayvanlar = [
//   { tur: "kedi", yas: 2 },
//   { tur: "köpek", yas: 3 },
//   { tur: "kedi", yas: 5 },
//   { tur: "kuş", yas: 1 }
// ];

// const cikti= hayvanlar.reduce((acc,hayvan)=>{

//     if(!acc[hayvan.tur]){
//         acc[hayvan.tur]=[]
//     }

//     acc[hayvan.tur].push(hayvan);

//     return acc
// },{})

// console.log(cikti);

///?Ürünleri kategorilere göre grupla//

// const urunler = [
//   { ad: "iPhone", kategori: "telefon", fiyat: 30000 },
//   { ad: "iPhone", kategori: "telefon", fiyat: 30000 },
//   { ad: "iPhone", kategori: "telefon", fiyat: 30000 },
//   { ad: "iPhone", kategori: "telefon", fiyat: 30000 },

//   { ad: "Samsung", kategori: "telefon", fiyat: 25000 },
//   { ad: "iPad", kategori: "tablet", fiyat: 15000 },
//   { ad: "Lenovo", kategori: "laptop", fiyat: 20000 },
//   { ad: "Macbook", kategori: "laptop", fiyat: 45000 }
// ];

// const cikti=urunler.reduce((acc,ad)=>{

//     if(!acc[ad.ad]){
//         acc[ad.ad]=[]
//     }

//     acc[ad.ad].push(ad);

//     return acc

// },{})

// console.log(cikti);

/// !Kategorilere Göre Ürün Sayısını Bul//

// const urunler = [
//   { isim: "iPhone", kategori: "telefon" },
//   { isim: "Samsung", kategori: "telefon" },
//   { isim: "Asus ZenBook", kategori: "laptop" },
//   { isim: "MacBook", kategori: "laptop" },
//   { isim: "iPad", kategori: "tablet" }
// ];

// const cikti = urunler.reduce((acc,urun)=>{

//     if(!acc[urun.kategori]){
//         acc[urun.kategori]=0;
//     }

//     acc[urun.kategori] ++;

//     return acc

// },{})

// console.log(cikti);

// const urunler = [
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },

//   { isim: "Samsung", kategori: "telefon", fiyat: 450 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },

//   { isim: "Asus", kategori: "laptop", fiyat: 900 },
//   { isim: "Asus", kategori: "laptop", fiyat: 900 },
//   { isim: "Asus", kategori: "laptop", fiyat: 900 },
//   { isim: "Asus", kategori: "laptop", fiyat: 900 },

// ];

//!Kategorilere göre toplam ürün adedi

// const cikti = urunler.reduce((acc,urun)=>{

//     if(!acc[urun.kategori]){
//         acc[urun.kategori]=0;
//     }

//     acc[urun.kategori]++;

//     return acc

// },{})

// console.log(cikti);

//!Kategorilere göre toplam fiyatı hesapla

// const cikti = urunler.reduce((acc,urun)=>{

//     if(!acc[urun.kategori]){
//         acc[urun.kategori]=0
//     }

//     acc[urun.kategori] += urun.fiyat;

//     return acc

// },{})

// console.log(cikti);

// const cikti = urunler.reduce((acc,urun)=>{

//     if(!acc[urun.isim]){
//         acc[urun.isim]=[]
//     }

//     acc[urun.isim].push(urun)

//     return acc

// },{})

// console.log(cikti);

// const cikti =urunler.reduce((acc,urun)=>{

//     if(!acc[urun.kategori]){
//         acc[urun.kategori]=[]
//     }

//     acc[urun.kategori].push(urun.isim)

//     acc[urun.kategori].sort()

//     return acc

// },{})

// console.log(cikti);

// const cikti =urunler.reduce((acc,urun)=>{

//     if(!acc[urun.isim]){
//         acc[urun.isim]=[]
//     }

//     acc[urun.isim].push(urun.isim.toUpperCase());

//     return acc

// },{})

// // console.log(cikti);
// const urunler = [
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },
//   { isim: "iPhone", kategori: "telefon", fiyat: 500 },

//   { isim: "Samsung", kategori: "telefon", fiyat: 450 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },
//   { isim: "MacBook", kategori: "laptop", fiyat: 1200 },

//   { isim: "Asus", kategori: "laptop", fiyat: 900 },
//   { isim: "Asus", kategori: "laptop", fiyat: 900 },
//   { isim: "Asusasasa", kategori: "laptop", fiyat: 900 },
//   { isim: "Asus", kategori: "laptop", fiyat: 900 },

// ];

// const cikti=urunler.reduce((acc,urun)=>{

//     if(!acc[urun.kategori]){
//         acc[urun.kategori]=urun.isim
//     }

//     else if(urun.isim.length > acc[urun.kategori].length){
//         acc[urun.kategori] = urun.isim
//     }

//     return acc

// },{})

// console.log(cikti);

//Fiyatı 100’den büyük ürünlerin isimlerini büyük harfe çevir ve sayısını bul

// const urunler = [
//   { isim: "Telefon", fiyat: 300 },
//   { isim: "Kulaklık", fiyat: 80 },
//   { isim: "Tablet", fiyat: 150 },
//   { isim: "Mouse", fiyat: 50 }
// ];

// const filtered= urunler.filter(urun=>urun.fiyat>100);

// const isimlerJust=filtered.map((filter)=>{
//     return filter.isim.toUpperCase();
// })

// const adet= isimlerJust.reduce((acc)=>{

//     return acc + 1;

// },0)

// console.log(adet);

// const urunler = [
//   { isim: "Telefon", fiyat: 300 },
//   { isim: "Kulaklık", fiyat: 80 },
//   { isim: "Tablet", fiyat: 150 },
//   { isim: "Mouse", fiyat: 50 }
// ];

// const urunler = [
//   { isim: "Telefon", fiyat: 300 },
//   { isim: "Kulaklık", fiyat: 80 },
//   { isim: "Tablet", fiyat: 150 },
//   { isim: "Mouse", fiyat: 50 },
// ];

// const cikti= urunler
// .filter(urun=>urun.isim === "Telefon")
// .map(urun=>({
//     ...urun,
//     isim:urun.isim.toLowerCase()
// }))
// .reduce((acc,urun)=>{

//     acc.push(urun.isim)

//     acc.sort();

//     return acc

// },[])

// console.log(cikti);

// const cikti = urunler
// .map(urun=>({
//     ...urun,
//     fiyat:Math.round(urun.fiyat *1.1)
// }))
// .filter(urun=>urun.fiyat<200)
// .reduce((acc,urun)=>acc+urun.fiyat,0);

// console.log(cikti);

///!/uzn tek tek

// const zamli=urunler.map(urun=>{
//     return {
//         ...urun,
//         fiyat:Math.round(urun.fiyat * 1.1)
//     }
// })

// const filtered=zamli.filter(zam=>zam.fiyat <200)

// const toplamfiyat=filtered.reduce((acc,urun)=>{
//     return acc + urun.fiyat
// },0)

//?tek satirda pesin sira
// const cikti = urunler
// .map(urun=>({
//     ...urun,
//     fiyat:Math.round(urun.fiyat *1.1)
// }))
// .filter(urun=>urun.fiyat<200)
// .reduce((acc,urun)=>acc+urun.fiyat,0);

// console.log(cikti);
// console.log(toplamfiyat);

// const filtered = urunler.filter((urun) => urun.fiyat > 100);

// const mapisim = filtered.map((urun) => {
//   return {
//     isim: urun.isim.toUpperCase(),
//   };
// });

// const adet =filtered.reduce((acc,urun)=>{
//     return acc +urun.fiyat
// },0)

// console.log(adet);

// const urunler = [
//   { isim: "Telefon", fiyat: 300 },
//   { isim: "Kulaklık", fiyat: 80 },
//   { isim: "Tablet", fiyat: 150 },
//   { isim: "Mouse", fiyat: 50 }
// ];

// const cikit = urunler
// .filter(urun=>urun.fiyat <200)
// .map(urun=>({
//     ...urun,
//     fiyat:Math.round(urun.fiyat * 1.2)
// })) /// ucuzdan pahaliya siraldi
// .sort((a,b)=>{
//     return a.fiyat - b.fiyat
// }) // index olarak ilk ikisini aldi
// .slice(0,2)
// .reduce((acc,toplam)=>{
//     return acc+toplam.fiyat
// },0)

// console.log(cikit);

// const urunler = [
//   { id:1, isim: "Laptop", kategori: "Elektronik", stok: 5 },
//   { id:2, isim: "Laptop", kategori: "Elektronik", stok: 5 },
//   { id:3,isim: "Klavye", kategori: "Elektronik", stok: 12 },
//   { id:4,isim: "Kitap", kategori: "Kültür", stok: 30 },
//   { id:5,isim: "Kitap", kategori: "Kültür", stok: 30 },
//   { id:6,isim: "Kitap", kategori: "Kültür", stok: 30 },
//   { id:7,isim: "Defter", kategori: "Kültür", stok: 22 }
// ];

// const cikti = urunler.reduce((acc,urun)=>{

//     acc[urun.id]=urun

//     return acc

// },{})

// console.log(cikti[6]);

// const cikti = urunler.reduce((acc,urun)=>{

//     if (!acc[urun.kategori]) {
//         acc[urun.kategori] = 0;
//     }

//    acc[urun.kategori] += urun.stok;

//     return acc

// },{})

// console.log(cikti);

// const ogrenciNotlari = [
//   { ad: 'Ayşe', not: 85, kategori: 'Matematik' },
//   { ad: 'Can', not: 40, kategori: 'Fizik' },
//   { ad: 'Elif', not: 92, kategori: 'Matematik' },
//   { ad: 'Deniz', not: 55, kategori: 'Kimya' },
//   { ad: 'Furkan', not: 78, kategori: 'Fizik' },
//   { ad: 'Gizem', not: 88, kategori: 'Matematik' },
// ];

// const cikt=ogrenciNotlari.filter(notlar=>notlar.not> 70)
// .slice(0,2)
// .map(notlar=>{
//   return{
//     ...notlar,
//     ad:notlar.ad,
//     not:notlar.not +10
//   }
// })
// .reduce((acc,notlar)=> acc+notlar.not,0) / 2 ;

// console.log(cikt);

// const etiketler = [
//   '#frontend', '#javascript', '#reactjs', '#yazilim',
//   '#css', '#html', '#donanim', '#backend', '#nodejs',
//   '#yapayzeka', '#python', '#veritabani'
// ];

// const cikti= etiketler
// .slice(2,8)
// .filter(etiket=> !etiket.includes("#yazilim"))
// .map(etiket=>etiket.slice(1).toUpperCase())
// .reduce((acc,metin)=>acc + " "+ metin)

// console.log(cikti);

// const urunler = [
//   { ad: 'Klavye', fiyat: 150, stok: 10, kategori: 'Aksesuarlar' },
//   { ad: 'Laptop', fiyat: 1500, stok: 3, kategori: 'Bilgisayar' },
//   { ad: 'Mouse', fiyat: 50, stok: 25, kategori: 'Aksesuarlar' },
//   { ad: 'Monitör', fiyat: 720, stok: 5, kategori: 'Bilgisayar' },
//   { ad: 'Webcam', fiyat: 120, stok: 0, kategori: 'Aksesuarlar' },
// ];

// const cikti =urunler
// .filter(urun=>urun.stok>0)
// .map(urun=>{

//   return{
//     ...urun,
//     ad:urun.ad.toUpperCase(),
//     fiyat:Math.round(urun.fiyat / 1.10)
//   }

// })//!
// .reduce((acc,urun)=>acc+ (urun.fiyat*urun.stok),0)

// console.log(cikti);

// const kullanicilar = [
//   { id: 101, kullaniciAdi: 'mehmet_y', aktif: true },
//   { id: 102, kullaniciAdi: 'ayse.k', aktif: false },
//   { id: 103, kullaniciAdi: 'deniz_a', aktif: true },
//   { id: 104, kullaniciAdi: 'furkan_t', aktif: true },
//   { id: 105, kullaniciAdi: 'gizem_s', aktif: false },
//   { id: 106, kullaniciAdi: 'can_b', aktif: true },
// ];

// const cikti=kullanicilar
// .slice(2)
// .filter(kullanici=> kullanici.aktif == true)
// .map(kullanici=>{

// const buyukharf= kullanici.kullaniciAdi.charAt(0).toUpperCase() + kullanici.kullaniciAdi.slice(1)

// return `${buyukharf} ! ${kullanici.id}`

// })

// console.log(cikti);

// const ogrenciNotlari = [
//   { ad: 'Ayşe', not: 85, kategori: 'Matematik' },
//   { ad: 'Can', not: 40, kategori: 'Fizik' },
//   { ad: 'Elif', not: 92, kategori: 'Matematik' },
//   { ad: 'Deniz', not: 55, kategori: 'Kimya' },
//   { ad: 'Furkan', not: 78, kategori: 'Fizik' },
//   { ad: 'Gizem', not: 88, kategori: 'Matematik' },
//   { ad: 'Hakan', not: 60, kategori: 'Fizik' },
// ];

// const cikti=ogrenciNotlari.filter(notlar=>notlar.not<70)
// .map(notlar=>{

//   return{
//     ...notlar,
//     ad:notlar.ad,
//     eksikNot:( 100 -notlar.not)
//   }
// })
// .reduce((acc,notlar)=>{

//   if(!acc[notlar.kategori]){
//     acc[notlar.kategori]=[]
//   }

//   acc[notlar.kategori].push(notlar.eksikNot)

//   return acc

// },{})

// console.log(cikti);

// const kitaplar = [
//   { ad: 'Dönüşüm', yazar: 'Kafka', fiyat: 15, sayfa: 120, yayinevi: 'A Yayınevi' },
//   { ad: 'Savaş ve Barış', yazar: 'Tolstoy', fiyat: 40, sayfa: 1500, yayinevi: 'B Yayınevi' },
//   { ad: 'Yabancı', yazar: 'Camus', fiyat: 22, sayfa: 160, yayinevi: 'A Yayınevi' },
//   { ad: 'Suç ve Ceza', yazar: 'Dostoyevski', fiyat: 35, sayfa: 600, yayinevi: 'C Yayınevi' },
//   { ad: '1984', yazar: 'Orwell', fiyat: 28, sayfa: 350, yayinevi: 'B Yayınevi' },
//   { ad: 'Küçük Prens', yazar: 'Saint-Exupéry', fiyat: 10, sayfa: 90, yayinevi: 'C Yayınevi' },
// ];

// const cikti=kitaplar.filter(kitap=>kitap.sayfa>200)
// .map(kitap=>{
//  return{
//    yayinevi:kitap.yayinevi,
//    yeniFiyat:kitap.fiyat +5,
//  }
// })
// .reduce((acc,kitap)=>{

//   if(!acc[kitap.yayinevi]){
//     acc[kitap.yayinevi]=0
//   }

//   acc[kitap.yayinevi]+= kitap.yeniFiyat

//   return acc

// },{})

// console.log(cikti);

// const calisanlar = [
//   { ad: 'Ayşe', maas: 75000, departman: 'Yazılım' },
//   { ad: 'Burak', maas: 60000, departman: 'Pazarlama' },
//   { ad: 'Cem', maas: 90000, departman: 'Yazılım' },
//   { ad: 'Deniz', maas: 50000, departman: 'Pazarlama' },
//   { ad: 'Ece', maas: 85000, departman: 'Hukuk' },
//   { ad: 'Furkan', maas: 70000, departman: 'Yazılım' },
// ];

// const cikti =calisanlar.filter(calisan=>calisan.maas > 70000)
// .map(calisan=>{

//   const ikramiye= 5000;
//   return{
//     ...calisan,
//     maas:calisan.maas + ikramiye
//   }
// })
// .reduce((acc,calisan)=>{

//   if(!acc[calisan.departman]){
//     acc[calisan.departman]=0
//   }

//   acc[calisan.departman] += calisan.maas

// return acc

// },{})

// const filmler = [
//   { ad: 'Inception', sure: 148, yil: 2010 },
//   { ad: 'The Matrix', sure: 136, yil: 1999 },
//   { ad: 'Interstellar', sure: 169, yil: 2014 },
//   { ad: 'Pulp Fiction', sure: 154, yil: 1994 },
//   { ad: 'Avatar', sure: 162, yil: 2010 },
//   { ad: 'Titanic', sure: 195, yil: 1997 },
// ];

// const cikti=filmler
// .filter(film=>film.sure>150)
// .map(film=>{
//   return{
//     yil:film.yil,
//     sure:film.sure
//   }
// })
// .reduce((acc,film)=>{

//   if(!acc[film.yil]){
//     acc[film.yil]=0
//   }

//   acc[film.yil] += film.sure

//   return acc

// },{})

// const siparisler = [
//   { id: 1, urun: 'Kitap', fiyat: 50, adet: 2, musteri: 'A' },
//   { id: 2, urun: 'Kalem', fiyat: 10, adet: 5, musteri: 'B' },
//   { id: 3, urun: 'Defter', fiyat: 25, adet: 3, musteri: 'A' },
//   { id: 4, urun: 'Silgi', fiyat: 5, adet: 10, musteri: 'C' },
//   { id: 5, urun: 'Kitap', fiyat: 50, adet: 1, musteri: 'C' },
// ];

// const cikti=siparisler.filter(siparis=>siparis.fiyat>20)
// .map(siparis=>{
//   return{
//       musteri:siparis.musteri,
//       toplamTutar: Math.round(siparis.fiyat * siparis.adet * 0.90)
//   }
// })
// .reduce((acc,siparis)=>{

//   const musteriId=siparis.musteri;

//   if(!acc[musteriId]){
//     acc[musteriId]=0
//   }

//   acc[musteriId]+= siparis.toplamTutar

//   return acc
// },{})

// console.log(cikti);

// const kampanyaVerileri = [
//   {
//     id: 1,
//     ad: "Kış İndirimi",
//     bütçe: 1500,
//     etkilesim: 3200,
//     durum: "Aktif",
//     hedef_ulke: "TR",
//   },
//   {
//     id: 2,
//     ad: "Yaz Lansmanı",
//     bütçe: 800,
//     etkilesim: 1200,
//     durum: "Pasif",
//     hedef_ulke: "TR",
//   },
//   {
//     id: 3,
//     ad: "Bahar Kampanyası",
//     bütçe: 2000,
//     etkilesim: 4500,
//     durum: "Aktif",
//     hedef_ulke: "US",
//   },
//   {
//     id: 4,
//     ad: "Tatil Teklifleri",
//     bütçe: 1000,
//     etkilesim: 2800,
//     durum: "Aktif",
//     hedef_ulke: "TR",
//   },
//   {
//     id: 5,
//     ad: "Eğitim Serisi",
//     bütçe: 500,
//     etkilesim: 900,
//     durum: "Aktif",
//     hedef_ulke: "US",
//   },
//   {
//     id: 6,
//     ad: "Yeni Ürün Duyurusu",
//     bütçe: 1200,
//     etkilesim: 3800,
//     durum: "Aktif",
//     hedef_ulke: "TR",
//   },
// ];

// const arinmisDIzi=kampanyaVerileri.filter(kampanya=>{
//  return kampanya.durum ==="Aktif" && kampanya.hedef_ulke ==="TR"
// })
// .map(kampanya=>{
//   const Bem= parseFloat(kampanya.bütçe / kampanya.etkilesim)
//   return{
//     ad:kampanya.ad,
//     //? toFixed stringe ceviryor
//     BEM:Bem.toFixed(2)

//   }
// })
// .slice(0,3)

// const toplamBem=arinmisDIzi.reduce((acc,toplam)=>{
//   return acc + parseFloat(toplam.BEM)
// },0)

// const ortlama= toplamBem / arinmisDIzi.length;

// console.log(toplamBem);

// const cikti = kampanyaVerileri.filter((kampanya) => {
//   const aktif = kampanya.durum === "Aktif";
//   const ulke = kampanya.hedef_ulke === "TR";
//   return aktif, ulke;
// })
// .map(kampanya=>{
//   return{
//     ad:kampanya.ad,
//     BEM:parseFloat(kampanya.bütçe / kampanya.etkilesim).toFixed(2)
//   }
// })
// .slice(0,3)
// .reduce((acc,sonuc)=>{
//   return acc + sonuc.BEM  / 3
// },0)

// const hamVeri = [
//   { kayitId: 10, urun_kodu: 'PC-2023', miktar: 5, fiyat_birim: 120, indirim_varmi: true },
//   { kayitId: 11, urun_kodu: 'MON-2023', miktar: 2, fiyat_birim: 300, indirim_varmi: false },
//   { kayitId: 12, urun_kodu: 'PC-2023', miktar: 1, fiyat_birim: 120, indirim_varmi: false },
//   { kayitId: 13, urun_kodu: 'KBL-2023', miktar: 10, fiyat_birim: 5, indirim_varmi: false },
//   { kayitId: 14, urun_kodu: 'MON-2023', miktar: 3, fiyat_birim: 300, indirim_varmi: true },
// ];

// const cikti= hamVeri.filter(veri=>veri.indirim_varmi == true)
// .slice(0,2)
// .map(veri=>{

//   return{
//     urun_kodu:veri.urun_kodu,
//     ToplamSatis:veri.miktar * veri.fiyat_birim,

//   }

// })
// .reduce((acc,veri)=>{

//   if(!acc[veri.urun_kodu]){
//     acc[veri.urun_kodu]=0
//   }

//   acc[veri.urun_kodu]+= veri.ToplamSatis

//   return acc

// },{})

// const hataKayitlari = [
//   { id: 201, modül: 'Ödeme', öncelik: 'Yüksek', atanan: 'Ayşe', sure: 4 }, // gün
//   { id: 202, modül: 'Kullanıcı', öncelik: 'Orta', atanan: 'Veli', sure: 1 },
//   { id: 203, modül: 'Ödeme', öncelik: 'Yüksek', atanan: 'Ayşe', sure: 6 },
//   { id: 204, modül: 'Anasayfa', öncelik: 'Düşük', atanan: 'Veli', sure: 0.5 },
//   { id: 205, modül: 'Ödeme', öncelik: 'Orta', atanan: 'Ayşe', sure: 2 },
//   { id: 206, modül: 'Kullanıcı', öncelik: 'Yüksek', atanan: 'Cem', sure: 3 },
// ];

// const cikti=hataKayitlari.
// filter(hata=>hata.modül ==="Ödeme")
// .map(hata=>{
//   const sure=hata.öncelik === "Yüksek" ? hata.sure + 3 : hata.sure
//   return{
//     atanan:hata.atanan,
//     Yenisure:sure
//   }
// })
// .reduce((acc,hata)=>{

//   if(!acc[hata.atanan]){
//     acc[hata.atanan]=0
//   }

//   acc[hata.atanan] += hata.Yenisure

// return acc

// },{})

// const sepetler= [
//   { urun_ad: 'Cep Telefonu', fiyat: 8000, miktar: 1, kategori: 'Elektronik' },
//   { urun_ad: 'Mouse', fiyat: 150, miktar: 2, kategori: 'Aksesuar' },
//   { urun_ad: 'Laptop Çantası', fiyat: 500, miktar: 1, kategori: 'Aksesuar' },
//   { urun_ad: 'Akıllı Saat', fiyat: 2000, miktar: 3, kategori: 'Elektronik' },
//   { urun_ad: 'Klavye', fiyat: 300, miktar: 1, kategori: 'Elektronik' },
// ];

// const cikti = sepetler.slice(0,4)
// .filter(sepet=>sepet.kategori.includes("Elektronik"))
// .map(sepet=>{
//   const indirimli= sepet.miktar > 2 ? sepet.fiyat * 0.95 : sepet.fiyat
//   const toplamtutar= indirimli * sepet.miktar

//   return{
//       urun:sepet.urun_ad,
//       fiyat: toplamtutar
//   }

// })
// .reduce((acc,sepet)=>{

//   return acc + sepet.fiyat
// },0)

// console.log(cikti);

// const oturumKayitlari = [
//   {
//     userId: 101,
//     aktivite: "Giriş",
//     sure: 5,
//     ulke: "TR",
//     VIP: true,
//     eylem: "sepete_ekle",
//   },
//   {
//     userId: 102,
//     aktivite: "Sayfa Gezintisi",
//     sure: 10,
//     ulke: "TR",
//     VIP: false,
//     eylem: "görüntüle",
//   },
//   {
//     userId: 101,
//     aktivite: "Arama",
//     sure: 3,
//     ulke: "TR",
//     VIP: true,
//     eylem: "görüntüle",
//   },
//   {
//     userId: 103,
//     aktivite: "Giriş",
//     sure: 8,
//     ulke: "US",
//     VIP: true,
//     eylem: "sepete_ekle",
//   },
//   {
//     userId: 104,
//     aktivite: "Sayfa Gezintisi",
//     sure: 12,
//     ulke: "DE",
//     VIP: false,
//     eylem: "görüntüle",
//   },
//   {
//     userId: 102,
//     aktivite: "Sepet",
//     sure: 7,
//     ulke: "TR",
//     VIP: false,
//     eylem: "sepete_ekle",
//   },
//   {
//     userId: 105,
//     aktivite: "Arama",
//     sure: 4,
//     ulke: "TR",
//     VIP: true,
//     eylem: "görüntüle",
//   },
//   {
//     userId: 103,
//     aktivite: "Ödeme",
//     sure: 20,
//     ulke: "US",
//     VIP: true,
//     eylem: "satın_al",
//   },
//   {
//     userId: 101,
//     aktivite: "Çıkış",
//     sure: 2,
//     ulke: "TR",
//     VIP: true,
//     eylem: "görüntüle",
//   },
//   {
//     userId: 106,
//     aktivite: "Giriş",
//     sure: 1,
//     ulke: "FR",
//     VIP: false,
//     eylem: "görüntüle",
//   },
// ];

// const cikti = oturumKayitlari
//   .filter((oturum) => {
//     const aktifler = ["Giriş", "Çıkış"];

//     return oturum.VIP === true && !aktifler.includes(oturum.aktivite);
//   })
//   .map((oturum) => {
//     return {
//       userId: oturum.userId,
//       sure: oturum.sure + 5,
//       eylem: oturum.eylem,
//     };
//   })
//   .reduce((acc, oturum) => {
    
//     acc[oturum.userId]=(acc[oturum]||0)+oturum.sure

//     return acc;
//   }, {})

//   const dizi=Object.entries(cikti).slice(0,3);
//   console.log(dizi);
  
//   const dorduncu=dizi.map(i=>{
//     return{
      
//     }
//   }).sort((a, b ,c) => a[1] - b[1])


// console.log(dorduncu);
