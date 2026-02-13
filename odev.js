// ? Bir kullanıcıya ait bilgileri tutan basit bir JavaScript kodu yazın.

// let adi= "orkun Kokcu"

// let yas=24

// let ogrencimi= false

//  const yashesaplama= yas+=5
// console.log(`adi:${adi},ogrenci:${ogrencimi},yas:${yas} bes sene sonra ${yashesaplama}`);

//? Bir ürün için basit bir fiyat bilgisi metni oluşturan JavaScript kodu yazın.

// let urunadi="laptop"

// let fiyat=3000
// let adet=5
// let İndirim = 0.20

// let toplamFiyat= fiyat * adet;

// let indirimTutar= toplamFiyat * İndirim

// let toplamTutar= toplamFiyat - indirimTutar

// console.log(`

//     urunadi:${urunadi},
//     Fiyat:${toplamTutar},
//     indirim:${indirimTutar}

//     `);

//?Öğrenci Sınav Notu Hesaplama (if / else)

// let notlar = prompt("Notunuzu giriniz");

// console.log(notlar);

// if (notlar > 90 && notlar < 100) {
//   console.log(`notunuz pek iyi ${notlar}`);
// } else if (notlar > 80 && notlar < 89) {
//   console.log(`notunuz iyi ${notlar}`);
// } else if (notlar > 70 && notlar < 79) {
//   console.log(`notunuz orta ${notlar}`);
// }else if(notlar > 60 && notlar < 69){
//   console.log(`notunuz gecti ${notlar}`);

// }else if(notlar >= 50 && notlar < 59){
//   console.log(`notunuz gecer ${notlar}`);

// }else{
//   console.log(`kaldinnnn!!! ${notlar}`);

// }

//?Yaşa Göre Koşullu Durum Kontrolü (if / else)

// let yas=prompt("yasinizi giriniz ")

// if(yas<18){
//     console.log("Resit degil");

// }else if(yas >18 && yas<65){
//     console.log("Calisma caginda");

// }else if (yas > 65){
//     console.log("Emekli");

// }else{
//     console.log("yasi uygun degil");

// }

//?Yaşa Göre Koşullu Durum Kontrolü (switch)
// let yas = prompt("yasinizi giriniz ");

// switch (true) {
//   case yas < 18:
//     console.log("caliscak yasta degils");

//     break;

//     case yas >18 && yas <65:
//         console.log("calisacak yasta");
//      break;

//      case yas >65:
//         console.log("emekli");
//         break;

//     default:
//         console.log("calisamaz yasta")

// }

//? Kullanıcı Rolüne Göre Yetki Yazdırma (switch)

// let rol=prompt("Yetki rolunuz nedir")

// switch(true){
//     case rol === "admin":
//     console.log("Tüm yetkilere sahipsiniz");
//     break;

//     case rol === "editor":
//         console.log("İçerik düzenleyebilirsiniz");
//         break;

//     case rol === "user":

//         console.log("Sadece görüntüleme yetkiniz var");
//         break;

//     default:
//         console.log("Gecersiz rol");

// }

//?1’den 10’a Kadar Yazdırma (for ile)

// for(let i=0; i<=10;i++) {

//     console.log(i);

// }

//?0–20 Arası Çift Sayıları Yazdırma (for ile)

// for (let i = 0; i <= 20; i++) {
//     let ciftMI = i % 2 === 0

//     console.log(i,ciftMI);

//     if(i%2===0){
//         console.log(i);

//     }
// }

//?Kullanıcı 0 Girene Kadar Devam Eden Sorgu (while ile)

// let girilensayi=prompt("Bir sayı giriniz (çıkmak için 0):")
// console.log(`girilen sayi:${girilensayi}`);

// while(girilensayi ==0){
//     console.log("cikis yapildi");
//     girilensayi ++
// }

//?10'dan 1'e geri sayma (while ile)

// let sayi =10;

// while(sayi >0){
//     console.log(sayi);

//     sayi --;

// }

//?oğru Şifre Girene Kadar Sormak (do while ile)

// let sifre;

// do{

//     sifre=prompt("sifreyi giriniz")

//     if(sifre == "1234"){
//         console.log("basarili");

//     }

// }while( sifre !== "1234");

///?Kullanıcı “evet” Diyene Kadar Devam Eden Prompt (do while ile)

// let devamMi;

// do {
//   devamMi = prompt("Devam etmek istiyor musunuz? (evet / hayır)");
//   if (devamMi == "evet") {
//     console.log("devam ediliyor");
//   }
// } while (devamMi === "evet" || devamMi == "");

//?Belirli Durumları Atlayarak Döngüye Devam Etme (continue)

// for (let i = 1; i <= 20; i++) {
//   if (i % 3 === 0)  {
//     continue;
//   }
//   console.log(i);
// }

//?Kullanıcıdan Alınan Elemanı Diziye Ekleme (push)

// let cities = ["İstanbul", "Ankara", "İzmir"];

// let kullanici=prompt("sehri giriniz")

// cities.push(kullanici);

// console.log(kullanici);
// console.log(cities);

//?Birden Fazla Kullanıcı Girdisini Diziye Ekleme (push)

// let gorev = [];

// let kacGorev = Number(prompt("kac gorev eklemek istiyorsunuz?"));

// for (let i = 1; i <= kacGorev; i++) {
//   let gorevAdi = prompt(`${i} gorevi giriniz `);

//   gorev.push(gorevAdi);
// }

// let gorevler=[]

// let KactaneGorev=Number(prompt("kac tane gorev eklemek istiyorsun?"))

// for(let i=1;i<=KactaneGorev; i++){
//      // kactaneGorev sayisi kadar donuyor donerken promt veriyi aliyor i kadar
//     let gorevAdi=prompt(`${i} gorevi giriniz`)

//     gorevler.push(gorevAdi)
// }

// console.log(gorevler);

// let gorevler=[]

// let kacAdetgorev=Number(prompt("kac adet gorev eklemek istersin"))

// for(let i =1; i<=kacAdetgorev;i++){
//     let kullaniciadeti=prompt(`${i} gorev giriniz`)

//     gorevler.push(kullaniciadeti)
// }

// console.log(gorevler);

//?Görev Listesinden Son Elemanı Silme (pop)

// let tasks = ["Mail gönder", "Toplantıya katıl", "Kod review yap"];

// let silinen= tasks.pop()
// console.log(silinen,tasks);

//?Kullanıcı Onayıyla Son Elemanı Kaldırma (pop)

// let files = ["rapor.pdf", "sunum.pptx", "foto.jpg"];

// let kullaniciYorum=prompt("son dosyayi silmek isterm isiniz?")

// if(kullaniciYorum === evet){
//    let silinen= files.pop();
//     console.log("silindi,",silinen);

// }else{
//     console.log(files);

// }

//?Listeden İlk Elemanı Kaldırma (shift)

// let persons = ["Ahmet", "Ayşe", "Mehmet"];

// let kaldirlan= persons.shift()

// console.log(kaldirlan);

//?Kullanıcı Onayıyla İlk Elemanı Silme (shift)

// let tickets = ["Şifre sıfırlama", "Ödeme hatası", "Hesap kilitlendi"];

// let kullaniciTalep=prompt("ilk talebi işleme almak istiyor musnuz? (evet / hayır)")

// if(kullaniciTalep === "evet"){

//     let silinenler=tickets.shift();
//     console.log(silinenler);

// }else{
//     console.log(tickets);

// }

///?Listenin Başına Yeni Eleman Ekleme (unshift)

// let tasks = ["Kod yaz", "Toplantıya gir", "Mail gönder"];

// let gorev= prompt("eklemek istediginiz gorev");

// tasks.unshift(gorev);

// console.log(tasks);

//?Kullanıcı Girdileriyle Öncelikli Liste Oluşturma (unshift) //

// let tasks=[]

// let sayiGorev=parseInt(prompt("kac adet gorev girceeksiniz"))

// for( let i = 0; i<sayiGorev;i++){
//     let alinanGorevler=prompt(`${i+1} .gorevi giriniz`)

//     tasks.unshift(alinanGorevler)
// }

// console.log(tasks);

//?Belirli Bir Index’ten Eleman Silme (splice)

// let lessons = ["JavaScript", "HTML", "CSS", "React"];

// let indexNo=prompt("silmek istediginiz index no ")

// if(indexNo > 4 ||indexNo < 0 ){
//     console.log("index no gecersiz");

// }else if (indexNo < 0){
//     console.log("index no gecersiz");

// }else{
//     lessons.splice(indexNo,1)
// }

// console.log(lessons);

//?Kullanıcı Kontrolünde Dinamik Liste Yönetimi (splice)

// let notes = ["Toplantı notu", "Ders notu", "Alışveriş listesi"];

// let devam=parseInt(prompt("not silmek icin 1 e not eklemek icin 2 e cikis 0 giriniz"))

// if( devam === 1){
//     let deleted=prompt("silmek istediginiz index no giriniz");

//     notes.splice(deleted,1);

// }else if(devam === 2){
//     let add =prompt("eklemek istediginiz not")
//     let addIndexNo =prompt("eklemek istediginiz not un index no")

//     notes.splice(addIndexNo,0,add)

// }else if( devam === 0) {
//     alert("islem iptal edildi")
// }else{
//     console.log("");

// }

// console.log(notes);

//?Bir Dizinin Belirli Bir Aralığını Kopyalama (slice)

// let lessons = ["JavaScript", "HTML", "CSS", "React"];

// let dersler=lessons.slice()

// console.log(lessons);
// console.log(dersler,"dersler");

//?Kullanıcı Seçimine Göre Dizi Parçası Alma (slice)

// let cities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];

// let firstindex=parseInt(prompt("baslangic indexi girniz"))
// let lastindex=parseInt(prompt("bitis indexi girniz"))

// let sehirler=cities.slice(firstindex,lastindex)

// console.log(sehirler);

//?Kullanıcıdan Alınan Verilerle Dizi Oluşturma (for)

// let isimler=[]

// let adetIsim=parseInt(prompt("kac adet isim girmek istiyorsunuz"))

// for(let i =0; i<adetIsim;i++){
//     let isim=prompt(`${i +1 } . sayi kadar ekleyiniz`)
//     isimler.push(isim)
// }

// console.log(isimler);

//?Kullanıcı Tercihine Göre Dizi Üzerinde İşlem Yapma (for)

// let Array=[]

// let kacAdet=parseInt(prompt("kac adet sayi girmek istiyorsunuz ?"))

// for ( let i =0; i<kacAdet;i++){
//     let alinanSayi=parseInt(prompt(`${i +1} . sayiyi giriniz`));

//     Array.push(alinanSayi)
// }

// let Tekmi=prompt("tek mi cift mi ")

//     if(Tekmi === "cift" ){
//         let cift = Array.filter(sayi=>sayi % 2 === 0 )

//         console.log(cift, "cift sayilar");

//     }else if( Tekmi === "tek"){
//         let tek=Array.filter(sayi=> sayi % 2 !== 0)

//         console.log(tek,"Tek sayilar");

//     }

//?Kullanıcıdan Alınan Verileri Yazdırma ( for of ile )

// let array=[]

// let adetSehir=parseInt(prompt("kac adet sehir gireceksiniz"))

// for (let i = 0;i<adetSehir;i++){
//     let alinanSehir=prompt(`2 sehri giriniiz`)

//     array.push(alinanSehir)
// }

// for (const sehir of array){
//     console.log(sehir);

// }

//?Kullanıcı Seçimine Göre Filtreleme (for of ile)

// let array =[]

// let kacAdet=parseInt(prompt("kac adet sayi girmek istiyorsunuz"))

// for(let i=0;i<kacAdet;i++){
//     let alinanSayi=prompt(`${i +1} n sayiyi giriniz`)

//     array.push(alinanSayi)
// }

// let pozifitfMi=prompt("pozitif ise p egatif ise n giriniz")

// for (const arr of array){
//     if(pozifitfMi === "p"){
//         let pozitifSayilar=array.filter(sayi=>sayi > 0)
//         console.log(pozitifSayilar,"pozotof sayilar");

//     }else if(pozifitfMi === "n"){
//         let NeagtifSayilar=array.filter(sayi=>sayi <0)
//         console.log(NeagtifSayilar,"neagtif sayilar");

//     }
// }

//?Kullanıcı Bilgisi ve Yetki Kontrol Sistemi (Bölüm sonu canavarı)

// let kullaniciAd=prompt("kullanici Adi giriniz")
// let kullaniciYas=parseInt(prompt("kullanici yasi giriniz"))
// let kullaniciIs=confirm("Calisiyor mu ?")
// let kullaniciRol=prompt("kullanici Rolu (admin,editor,user) giriniz")

// if(kullaniciYas <18){
//  console.log("kullanici Resit degil");

// }else if ( kullaniciYas >=18 && kullaniciYas <65 ){
//     console.log(
//   `${kullaniciIs
//     ? "Çalışma çağında ve çalışıyor"
//     : "Çalışma çağında ama çalışmıyor"}`
// );

// } else if(kullaniciYas > 65){
//     console.log("emekli");

// }

// if(kullaniciRol === "admin"){
//     console.log("Tüm yetkilere sahipsiniz");

// }else if (kullaniciRol === "editor"){
//     console.log("İçerik düzenleyebilirsiniz");

// }else if(kullaniciRol === "user"){
//     console.log( "Sadece görüntüleme yetkiniz var");

// }else{
//     console.log("gecersiz rol");

// }

// const yasdurumu=kullaniciYas < 18 ? "resit degil" : (kullaniciYas < 65 ? "calismaya uygun" :"emekli")
// const calismaDurumu= kullaniciIs ? "Calisiyor" : "calismiyor";
// const yetki= kullaniciRol === "admin" ? "herseye yetki var" : (kullaniciRol === "editor" ? "duzenleme yetkisi" : "sadece goruntulume")

// console.log(`Durum:${yasdurumu} ${calismaDurumu} yetki:${yetki}`);

//?Kullanıcı Girdileriyle Akıllı Döngü ve Filtreleme Sistemi (Bölüm sonu canavarı)

// let array=[]

// const GirisSayisi=parseInt(prompt("kac adet sayi girmek istiyorsunuz?"))

// for (let i =0;i<GirisSayisi;i++){

//     const alinanSayi=parseInt(prompt("sayi giriniz"))

// if (alinanSayi === 0){
//     continue;
// }
// else if(alinanSayi <0){
//     break;
// }
// else{
//     array.push(alinanSayi)
// }

// }

// const toplamDizi=array.reduce((acc,sayi)=>{
//     return acc + sayi
// },0)

// console.log(array);

// let tek=0;
// let cift =0;

// array.forEach(sayi=>{
//     sayi % 2 ===0 ? cift ++ : tek++;

// })

// console.log("cift",cift);
// console.log("tek",tek);

//?Kullanıcı Bilgilerini Key–Value Olarak Saklama

// const ad=prompt("isim giriniz")

// const yas =prompt("yas giriniz")
// const meslek =prompt("meslek giriniz")

// const person={
//     ad:ad,
//     yas:yas,
//     meslek:meslek
// }

// console.log(person.ad);
// console.log(person.yas);
// console.log(person.meslek);

//?Ayarlar Mantığını Object ile Modelleme

// const tema=prompt("tema rengi giriniz")
// const bildirim=confirm("bildirim  acik mi")
// const dil=prompt("dil tercihi giriniz")

// const ayalar={
//     tema,
//     bildirim,
//     dil
// }

// console.log(ayalar);

//?Kullanıcı Profil Bilgisi ve Koşullu Gösterim (Object Key–Value)

// const ad=prompt("isim giriniz")
// const yas=prompt("yas giriniz")
// const rol=prompt("rol  giriniz")

// const person={
//     ad,
//     yas,
//     rol
// }

// if(person.yas<18){
//     console.log("resit degil");

// }else if(person.yas>=18 && person.rol ==="admin"){
//     console.log("yonetici erisimi");

// }else if(person.yas>=18 && person.rol !== "admin"){
//     console.log("standart erisim");

// }

// console.log(
//     `
//      ${person.yas <18 ? "resit degil" :(person.yas >18 && person.rol ==="admin" ? "Yonetici erisimi" : person.yas >18 && person.rol !== "admin" ? "standart erisim" :"")}
//     `
// );

//?Kullanıcı Profilini Dinamik Olarak Güncelleme

// let user = {
//   name: "Ali",
//   age: 28
// }

// const Evetmi=confirm("telefon numarasi eklemek ister misiniz")

// if(Evetmi === true){
//     const telefon=parseInt(prompt("telefon numarasi giriniz"))

//     user.telefon=telefon;
// }else{
//     console.log("telefon no eklenmedi");

// }

// console.log(user);

//?Ayar Silme Yetkisi (Property Silme)

// let settings = {
//   theme: "dark",
//   notifications: true,
//   debug: true
// };

// const Evetmi=confirm(" debug ayarlari silmek ister misniz?")

// if( Evetmi === true){
//     delete settings.debug
//     console.log("silindi",settings);

// }else{
//     console.log(settings,"silinmedi");
// }

//?Yetkiye Göre Objeye Yeni Kullanıcı Ekleme

// let users = {
//   ali: "admin",
//   ayse: "user",
//   mehmet: "user"
// };

// const isim=prompt("adininzi giriniz")

// if(!Object.keys(users).includes(isim)){
//     console.log("kullanici bulunamadi");
// }else if( users[isim]==="admin"){
//     const yenikullaniciAdi=prompt("eklemek istediginiz kullanici adi")
//     const yenikullaniciYetki=prompt("eklemek istediginiz kullanicinin yetkisi")

//     users[yenikullaniciAdi]=yenikullaniciYetki;

// }else if( isim === users.ayse || users.mehmet){
//     console.log("kulanici ekleme yetkiniz yok");

// }

// console.log(users);

//?Kullanıcı Profili ve Adres Bilgileri (Nested Object)

// const ad=prompt("isim giriniz")
// const sehir =prompt("sehir giriniz")
// const ilce=prompt("ilce giriniz")

// let user={
//     name:ad,
//     adress:{
//         city:sehir,
//         distric:ilce
//     }
// }

// console.log(
//     `kullanici ad ${user.name} kullanici sehir ${user.adress.city} kullanici ilce ${user.adress.distric}`
// );

//?Kargo Gönderi ve Alıcı Bilgileri (2 Katmanlı Nested Object)

//   const gondericiAdi= prompt("Gönderici adını giriniz")
//  const aliciAdi= prompt("Alıcı adını giriniz")
//   const sehir= prompt("Alıcının şehir bilgisini giriniz")
//   const ilce= prompt("Alıcının ilçe bilgisini giriniz")
//   const kargoFirmasi= prompt("Kargo firmasını giriniz")
//   const takipNo= prompt("Kargo takip numarasını giriniz")

//   const info={
//     gonderen:{
//         name:gondericiAdi
//     },
//     alici:{
//         AliciName:aliciAdi,
//         Aliciadress:{
//             sehir:sehir,
//             ilce:ilce
//         }
//     },

//     sevkiyat:{
//         firma:kargoFirmasi,
//         TakipNo:takipNo
//     }

//   }

//   console.log(info);

//?Kullanıcı Bilgilerindeki Alanları Listeleme

// let user = {
//   name: "Ali",
//   age: 30,
//   role: "admin",
//   active: true
// };

// console.log(Object.keys(user));

//?Ayar Kontrolü – Kaç Tane Ayar Var?

// let settings = {
//   theme: "dark",
//   notifications: true,
//   language: "tr",
//   autoSave: false
// };

// console.log(Object.keys(settings).length);

//?Kullanıcı Bilgilerindeki Değerleri Listeleme

// let user = {
//   name: "Ayşe",
//   age: 27,
//   role: "editor",
//   active: true
// };

// console.log(Object.values(user));

//?Ayar Değerlerinden Açık Olanları Sayma

// let settings = {
//   notifications: true,
//   darkMode: false,
//   autoSave: true,
//   locationAccess: false
// };

// let dogru=0;

// let yanlis=0;

// Object.values(settings).forEach(val=>{
//     val === true ? dogru++ : yanlis++
// })

// console.log(dogru,yanlis);

//?Kullanıcı Bilgilerini Key-Value Olarak Listeleme

// let user = {
//   name: "Mehmet",
//   age: 32,
//   role: "admin"
// };

// console.log(Object.entries(user));

//?Yetkisi Admin Olan Kullanıcıyı Bulma

// let users = {
//   ali: "user",
//   ayse: "editor",
//   veli: "admin",
//   mehmet: "user"
// };

//foreach break destelemez

// for(const [key,value] of Object.entries(users)){
//     if(value === "admin"){
//         console.log("admin",key);
//         break;

//     }
// }

// const [] icindeki degerler object entries gelen key valunun erisimidir
// for ( const [key,value] of Object.entries(users)){
//     console.log("key" ,key , "value",value);

// }

//?Kullanıcı Ayarlarını Genişletme (Object + Spread)

// let baseSettings = {
//   theme: "dark",
//   notifications: true
// };

// console.log("eski ayar" , baseSettings);

// let yeniAyar={...baseSettings,thema:"white",body:"pink"}

// console.log(yeniAyar);

//?İki Kullanıcı Listesini Birleştirme (Array + Spread)

// let frontendUsers = ["Ali", "Ayşe", "Mehmet"];
// let backendUsers = ["Veli", "Zeynep"];

// const fullStack=[...frontendUsers,...backendUsers]
// console.log(fullStack);

//?Kullanıcıdan Gelen Ek Bilgileri Toplama (Object + Rest)

// let user = {
//   isim: "Ayşe",
//   yas: 26,
//   sehir: "İstanbul",
//   meslek: "Designer",
//   calisiyorMu: true
// };

// const {isim,sehir,...geriye}=user;

// console.log(isim,sehir);
// console.log(geriye);

//?Sabit Ayarları Ayır, Kullanıcı Tercihlerini Topla (Object + Rest)

// let config = {
//   appName: "FrontendApp",
//   version: "1.2.0",
//   theme: "dark",
//   language: "tr",
//   autoSave: true
// };

// const {appName,version,...UserPrefrence}=config;

// console.log(appName,version,);
// console.log(UserPrefrence);

//?Yetkili Kargo Yönetim Sistemi - Bölüm Sonu Canavarı

// let users = {
// ali: "admin",
// ayse: "user",
// mehmet: "user"
// };

//kullanici sistemi

// let kullanici=prompt("Kullanıcı adını giriniz").toLowerCase();

// if(!Object.keys(users).includes(kullanici)){
//     console.log("kullanici bulunamadi");
// }else if(users[kullanici] !=="admin"){
//     console.log("yetkiniz yok");

// }else if(users[kullanici]=== "admin"){
//     console.log("yetkiniz var");

//     const gondericiadi=prompt("gonderici adi")
//     const aliciAdi=prompt("alici adi adi")
//     const aliciSehir=prompt("alici sehir giriniz")
//     const aliciilce=prompt("alici ilce adi")
//     const kargoFirmasi=prompt("kargo firmasi")
//     const takipNo=prompt("Takip no")

//     let info={
//         gonderen:{
//             gondericiadi:gondericiadi
//         },

//         alici:{
//             aliciadi:aliciAdi,
//             adressAlic:{
//                 sehir:aliciSehir,
//                 ilce:aliciilce
//             }
//         },
//         sevkiyat:{
//             kargoFirmasi:kargoFirmasi,
//             takipNo:takipNo
//         }
//     }

//     let yeniInfo={...info,durum:"hazirlaniyor"}

//     console.log("kargo ozet bilgileri", Object.entries(yeniInfo));

//     const {alici:{aliciadi,...adressAlic},...gerikalan}=info

//     console.log(aliciadi,adressAlic,"rest");

// }

//?Taş - Kağıt - Makas

// let kullaniciSkor = 0;
// let bilgisyarSkor = 0;

// let Tur = 3;

// for (let i = 0; i < Tur; i++) {
//   const bilgisayarSecimi = ["tas", "kağıt", "makas"].at(
//     Math.floor(Math.random() * 3)
//   );

//   console.log(bilgisayarSecimi, "pc secicmi");

//   const kullaniciSecimi = prompt("tas mi kagit mi makas mi ").toLowerCase();

//   if (kullaniciSecimi === bilgisayarSecimi) {
//     alert("berabere");
//   } else if (
//     (kullaniciSecimi === "tas" && bilgisayarSecimi === "makas") ||
//     (kullaniciSecimi === "kagit" && bilgisayarSecimi === "tas") ||
//     (kullaniciSecimi === "makas" && bilgisayarSecimi === "kagit")
//   ) {
//     kullaniciSkor++;
//     alert("bu turu siz dogru bildiniz");
//   }else{
//     bilgisyarSkor++
//     alert("bu turu pc kazandi")
//   }
// }

// console.log("pc:", bilgisyarSkor, "siz", kullaniciSkor);

//?Kullanıcıdan Alınan Bilgilerle Dinamik Alışveriş Listesi Oluşturma

// let array=[]

// let adetSayisi=parseInt(prompt("kac adet urun eklemek istiyorsunuz"))

// for(let i =0; i<adetSayisi;i++){
//     let urun=prompt("girmek istediniz urun");

//     array.push(urun)
// }
// console.log(array.length);

//?Kullanıcıdan Alınan İsimler Arasında Arama ve Sayma

// let array=[]

// let adetSayisi=parseInt(prompt("kac adet urun eklemek istiyorsunuz"))

// for (let i =0;i<adetSayisi;i++){
//     let urun=prompt("urun giriniz")

//     console.log(urun,"eklendi");

//     array.push(urun)

// }

// let arananUrun=prompt("aranacak urunu giriniz")

//     const arananIsim=array.reduce((sayac,urun)=>{
//             if(urun===arananUrun){
//                 return sayac +1
//             }else{
//                 console.log("aranan urun bulunamadi");

//             }
//             return sayac
//     },0)

//     console.log("aradidigniz urun bu kadar gecti:",arananIsim);

//?Kullanıcıdan Alınan Sayılarda Tek ve Çift Toplamlarını Hesaplama

// let array=[];

// let adetSayisi=parseInt(prompt("kac adet urun eklemek istiyorsunuz"))

// for (let i =0;i<adetSayisi;i++){
//     let urun=parseInt(prompt("sayi giriniz"))
//     array.push(urun)
// }

// array.forEach(sayi=>{
//     if(sayi % 2 ===0 ){
//         let toplamcift = sayi.reduce((a,b)=>a+b,0)
//     }else{
//         let toplamtek=sayi.reduce((a,b)=>a+b,0)
//     }
// })

// const toplamcift=array
// .filter(sayi=> sayi % 2 === 0)
// .reduce((a,b)=>a+b,0);

// const toplamtek=array
// .filter(sayi=>sayi % 2 !== 0)
// .reduce((a,b)=>a+b,0)

// console.log("cift toplamlari",toplamcift);
// console.log("tek toplamlari",toplamtek);

//?Kullanıcıdan Alınan İsimleri Alfabetik Olarak Sıralama

// let array=[]

// const adet=parseInt(prompt("kac adet isim girmek istiyorusunuz?"))

// for ( let i=0;i<adet;i++){

//     let girilenAd=prompt(`${i +1}.adi giriniz)`)
//     console.log(girilenAd,"girdiniz ad");
//    array.push(girilenAd)

// }

// let Alfabetik=array.sort((a, b) => a.localeCompare(b,"tr"))

// console.log(Alfabetik);

//?Kullanıcıdan Alınan Meyvelerin Tekrar Sayısını Hesaplama

// let meyve =[]

// let adet=parseInt(prompt("kac adet giriceksiniz"))

// for(let i =0;i<adet;i++){
//     let alinanMeyve=prompt(`${i +1}.meyveyi gririniz`)

//     meyve.push(alinanMeyve)

// }

// const sayilanMeyve=meyve.reduce((sayac,meyve)=>{
//     sayac[meyve]=(sayac[meyve] || 0) +1

//     return sayac
// },{})

// console.log(sayilanMeyve,"bu kadar gecti");

//?Rastgele Sayı Tahmin Oyunu

// let rastgeleSayi = Math.floor(Math.random() * 10) + 1;

// let kullaniciHak = parseInt("5");
// let kullaniciKalanHakki = 5;

// for (let i = 0; i < 5; i++) {
//   let alinanSayi = parseInt(prompt(`${kullaniciHak - 1} .kalan hakkiniz `));

//   if (alinanSayi > rastgeleSayi) {
//     kullaniciKalanHakki--;
//         console.log(`daha kucuk sayi denemelisin ve kalan hakkiniz${kullaniciKalanHakki}`);
//   } else if (alinanSayi < rastgeleSayi) {
//     kullaniciKalanHakki--;
//        console.log(`daha buyuk sayi denemelisin ve kalan hakkiniz${kullaniciKalanHakki}`);

//   } else if (alinanSayi === rastgeleSayi) {

//     console.log(`tebrikler bildiniz ve kalan hakkiniz${kullaniciKalanHakki} ve dogru sayi ${rastgeleSayi}`);
//       break;
//   }

//   else{
//     console.log("hakkiniz kalmadi ");

//   }

// }

//?Kullanıcıdan Alınan Sayıları Ayırma ve Küçükten Büyüğe Sıralam

// let array=[]
// let cift=[]
// let tek=[]

// let adet=parseInt(prompt("kac adet girmek istiyorsunz?"))

// for (let i =0;i<adet;i++){
//     let alinanSayi=parseInt(prompt(`${i +1} sayiyi giriniz`))

//     array.push(alinanSayi)
// }

// for(let i=0;i<array.length;i++){
//     if(array[i]% 2 === 0 ){
//         cift.push(array[i])
//     }else{
//         tek.push(array[i])
//     }
// }

// const ciftSayi=array.filter((sayi=>sayi % 2 === 0 ))
// cift.push(ciftSayi)

// const teksayi=array.filter((sayi=>sayi % 2 !== 0))

// tek.push(teksayi)

// console.log(tek,"teksayilar",cift,"cift sayilar");

// let siralanmis=array.sort((a,b)=>a-b)

// console.log(siralanmis,"buyukten kucuge siralnmis hali");

//?Basit Kullanıcı Yönetim Sistemi (Arama, Ekleme, Silme, Güncelleme) (Yeni yıl hediyesi 🥳)

//?Şehir Verilerini DOM ile Listeleme (mini pratik)

// const sehirlistesi=document.querySelector("#sehirlistesi")
// const yemeklistesi=document.querySelector("#yemek")
// const yerler=document.querySelector("#mekan")
// const plaka=document.querySelector("#plaka")

// let cities = [
//   {
//       city: "Adana",
//       famousFor: "Kebap",
//       type: "food",
//       plateNumber: "01"
//   },
//   {

//       city: "Ankara",
//       famousFor: "Simidi",
//       type: "food",
//       plateNumber: "06"
//   },
//   {
//       city: "İstanbul",
//       famousFor: "Boğaz",
//       type: "place",
//       plateNumber: "34"
//   },
//   {
//       city: "İzmir",
//       famousFor: "Boyoz",
//       type: "food",
//       plateNumber: "35"
//   },
//   {
//       city: "Bursa",
//       famousFor: "İskender Kebabı",
//       type: "food",
//       plateNumber: "16"
//   },
//   {
//       city: "Antalya",
//       famousFor: "Düden Şelalesi",
//       type: "place",
//       plateNumber: "07"
//   },
//   {
//       city: "Gaziantep",
//       famousFor: "Baklava",
//       type: "food",
//       plateNumber: "27"
//   },
//   {
//       city: "Konya",
//       famousFor: "Etli Ekmek",
//       type: "food",
//       plateNumber: "42"
//   },
//   {
//       city: "Trabzon",
//       famousFor: "Hamsi",
//       type: "food",
//       plateNumber: "61"
//   },
//   {
//       city: "Kayseri",
//       famousFor: "Mantı",
//       type: "food",
//       plateNumber: "38"
//   },
//   {
//       city: "Eskişehir",
//       famousFor: "Lületaşı",
//       type: "place",
//       plateNumber: "26"
//   },
//   {
//       city: "Rize",
//       famousFor: "Çay",
//       type: "food",
//       plateNumber: "53"
//   },
//   {
//       city: "Erzurum",
//       famousFor: "Cağ Kebabı",
//       type: "food",
//       plateNumber: "25"
//   },
//   {
//       city: "Diyarbakır",
//       famousFor: "Karpuz",
//       type: "place",
//       plateNumber: "21"
//   },
//   {
//       city: "Mardin",
//       famousFor: "Taş Evler",
//       type: "place",
//       plateNumber: "47"
//   },
//   {
//       city: "Van",
//       famousFor: "Van Kedisi",
//       type: "place",
//       plateNumber: "65"
//   },
//   {
//       city: "Sivas",
//       famousFor: "Kangal Köpeği",
//       type: "place",
//       plateNumber: "58"
//   },
//   {
//       city: "Şanlıurfa",
//       famousFor: "Balıklıgöl",
//       type: "place",
//       plateNumber: "63"
//   },
//   {
//       city: "Mersin",
//       famousFor: "Tantuni",
//       type: "food",
//       plateNumber: "33"
//   },
//   {
//       city: "Muğla",
//       famousFor: "Turistik Yerleri",
//       type: "place",
//       plateNumber: "48"
//   },
//   {
//       city: "Çanakkale",
//       famousFor: "Tarihi Gelibolu Yarımadası",
//       type: "place",
//       plateNumber: "17"
//   },
//   {
//       city: "Hatay",
//       famousFor: "Antakya Mozaikleri",
//       type: "place",
//       plateNumber: "31"
//   },
//   {
//       city: "İzmir",
//       famousFor: "Efes Antik Kenti",
//       type: "place",
//       plateNumber: "35"
//   },
//   {
//       city: "Nevşehir",
//       famousFor: "Kapadokya",
//       type: "place",
//       plateNumber: "50"
//   },
//   {
//       city: "Aydın",
//       famousFor: "Milet Antik Kenti",
//       type: "place",
//       plateNumber: "09"
//   }
// ];

// for (const city of cities){
//     console.log(city);

//     sehirlistesi.innerHTML += `
//        <li>
//        sehir:${city.city}
//        </li>

//     `
// }

//?Üst maddeye ek olarak :  Yemekleri ile ünlü olan şehirleri ayrı listeleyelim.
// for (const city of cities){
//     console.log(city);

//     if(city.type === "food"){
//         yemeklistesi.innerHTML += `

//         <li>
//         sehir:${city.city}
//         unluyemegi:${city.famousFor}
//         </li>

//         `
//     }
//     else{}

// }

//? Üst maddeye ek olarak :  Tarihi yerler ile ünlü olan şehirleri ayrı listeleyelim.

// for (const city of cities){

//     if(city.type==="place"){
//         yerler.innerHTML +=`

//         <li>
//         sehir:${city.city}
//         yerler:${city.famousFor}
//         </li>

//         `
//     }

// }

//?Üst maddeye ek olarak :  Plaka numarası tek ve çift olan şehirleri ayrı listeleyelim.

// for (const city of cities){

//     if(city.plateNumber % 2===0 ){
//         plaka.innerHTML +=`
//         <li>
//             sehir:${city.city}
//             plaka:${city.plateNumber}
//         </li>

//         `

//     }

// }

//!todo deneme

// const input = document.querySelector("#todo-input");
// const addbtn = document.querySelector("#add-btn");
// const todos = document.querySelector("#todos");

// let array = [];

// addbtn.addEventListener("click", handleClick);

// function handleClick() {
//   const value = input.value.trim();
//   if (value === "") return;
//   const todo={
//     id:Date.now(),
//     text:value
//   }
//   array.push(todo);
//   input.value = "";
//   console.log(array);

//   rendertodo()

// }

// function deletetodo(id){
//   array=array.filter((item)=>item.id !==id)
//   rendertodo()
// }

// function rendertodo(){

//     todos.innerHTML=""

//   array.forEach((item) => {
//     todos.innerHTML += `

//    <li>

//         ${item.text}
//        <button onclick={deletetodo(${item.id})} >sil</button>

//     </li>

//     `;
//   });
// }

// function handleClick (){
//     const value=input.value.trim()

//     if(value==="")return;

//     const todo={
//         id:Date.now(),
//         text:value
//     }

//     array.push(todo)

//     rendertodo()
// }

// function deleteTodo(id){
//     console.log(id);

//     array=array.filter((item)=>item.id !== id)
//     rendertodo()
// }

// function rendertodo(){
//     todos.innerHTML="";

//     array.forEach((item)=>{
//         todos.innerHTML +=`

//          <li>

//         ${item.text}
//        <button onclick={deleteTodo(${item.id})} >sil</button>

//      </li>

//         `
//     })

// }

//?Öğrenci ve Eğitmen Verilerini DOM ile Listeleme (mini-pratik)

// let students = [
//   {
//     id: 1,
//     name: "Ayşe",
//     lastname: "Yıldırım",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 2,
//     name: "Emre",
//     lastname: "Kara",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 3,
//     name: "Zeynep",
//     lastname: "Demir",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 4,
//     name: "Burak",
//     lastname: "Aydın",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 5,
//     name: "Elif",
//     lastname: "Çelik",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 6,
//     name: "Mert",
//     lastname: "Koç",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 7,
//     name: "Sude",
//     lastname: "Arslan",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 8,
//     name: "Can",
//     lastname: "Öztürk",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 9,
//     name: "İrem",
//     lastname: "Şahin",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 10,
//     name: "Kerem",
//     lastname: "Yalçın",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 11,
//     name: "Buse",
//     lastname: "Aksoy",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 12,
//     name: "Oğuz",
//     lastname: "Eren",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 13,
//     name: "Melis",
//     lastname: "Güler",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 14,
//     name: "Onur",
//     lastname: "Bozkurt",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 15,
//     name: "Derya",
//     lastname: "Kurt",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 16,
//     name: "Furkan",
//     lastname: "Bulut",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 17,
//     name: "Ece",
//     lastname: "Polat",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 18,
//     name: "Hakan",
//     lastname: "Uçar",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 19,
//     name: "Naz",
//     lastname: "Ergin",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 20,
//     name: "Kaan",
//     lastname: "Sezer",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 21,
//     name: "Selin",
//     lastname: "Taş",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 22,
//     name: "Batuhan",
//     lastname: "Keskin",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 23,
//     name: "Ceren",
//     lastname: "Dinç",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 24,
//     name: "Serkan",
//     lastname: "Kaplan",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 25,
//     name: "Yağmur",
//     lastname: "Yavuz",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Öğrenci"
//   },
//   {
//     id: 26,
//     name: "Ahmet",
//     lastname: "Kılıç",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 27,
//     name: "Leyla",
//     lastname: "Doğan",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 28,
//     name: "Yusuf",
//     lastname: "Aslan",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 29,
//     name: "Nehir",
//     lastname: "Korkmaz",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 30,
//     name: "Enes",
//     lastname: "Bayram",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 31,
//     name: "Sıla",
//     lastname: "Karaca",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 32,
//     name: "Tolga",
//     lastname: "Özer",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 33,
//     name: "Gizem",
//     lastname: "Mutlu",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 34,
//     name: "Umut",
//     lastname: "Acar",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 35,
//     name: "Hande",
//     lastname: "Işık",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 36,
//     name: "Eren",
//     lastname: "Tunç",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 37,
//     name: "Aslı",
//     lastname: "Yılmaz",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 38,
//     name: "Samet",
//     lastname: "Toprak",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 39,
//     name: "Beyza",
//     lastname: "Önal",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 40,
//     name: "İsmail",
//     lastname: "Çınar",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 41,
//     name: "Merve",
//     lastname: "Alkan",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 42,
//     name: "Volkan",
//     lastname: "Kaya",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 43,
//     name: "Pelin",
//     lastname: "Soylu",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 44,
//     name: "Arda",
//     lastname: "Yüksel",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 45,
//     name: "Nisa",
//     lastname: "Demirtaş",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 46,
//     name: "Kadir",
//     lastname: "Şimşek",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 47,
//     name: "Eylül",
//     lastname: "Özkan",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 48,
//     name: "Sinan",
//     lastname: "Gündüz",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 49,
//     name: "Rabia",
//     lastname: "Karagöz",
//     gender: "Kadın",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 50,
//     name: "Alper",
//     lastname: "Taşkın",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Öğrenci"
//   },
//   {
//     id: 51,
//     name: "Orhan",
//     lastname: "Ekici",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Eğitmen"
//   },
//   {
//     id: 52,
//     name: "Nihat",
//     lastname: "Duysak",
//     gender: "Erkek",
//     section: "Frontend",
//     role: "Eğitmen"
//   },
//   {
//     id: 53,
//     name: "Ebru",
//     lastname: "Korkut",
//     gender: "Kadın",
//     section: "Frontend",
//     role: "Eğitmen"
//   },
//   {
//     id: 54,
//     name: "Serdar",
//     lastname: "Akın",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Eğitmen"
//   },
//   {
//     id: 55,
//     name: "Gökhan",
//     lastname: "Ersoy",
//     gender: "Erkek",
//     section: "Backend",
//     role: "Eğitmen"
//   },
// ];

// const ogrenciler=document.querySelector("#ogrenciler")
// const Kizogrenciler=document.querySelector("#Kizogrenciler")
// const Frontend=document.querySelector("#frontend")
// const backend=document.querySelector("#backend")

// for (const student of students){

//     console.log(student);

//     if(student.gender==="Erkek"){

//     ogrenciler.innerHTML +=`

//         <li>
//         ogrenci isim :${student.name}-${student.lastname}

//         </li> `
//     }

//     if(student.gender ==="Kadın"){

//          Kizogrenciler.innerHTML +=`

//          <li>
//         ogrenci isim :${student.name}-${student.lastname}

//         </li> `

//     }

// }

// for (const student of students){
//     if(student.section === "Frontend"){
//         Frontend.innerHTML +=`
//          <li>
//         ogrenci isim :${student.name}-${student.section}

//         </li>

//         `
//     }else{
//          backend.innerHTML +=`
//          <li>
//         ogrenci isim :${student.name}-${student.section}

//         </li>

//         `
//     }
// }

//?Öğrenci Otomasyonu

let ogrenciler = JSON.parse(localStorage.getItem("students")) || [];

let students = [
  {
    id: 1,
    ad: "Samet",
    soyad: "Kolsuz",
    yas: 29,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?1",
  },
  {
    id: 2,
    ad: "Ayşe",
    soyad: "Yılmaz",
    yas: 22,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?2",
  },
  {
    id: 3,
    ad: "Emre",
    soyad: "Kara",
    yas: 25,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?3",
  },
  {
    id: 4,
    ad: "Zeynep",
    soyad: "Demir",
    yas: 21,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?4",
  },
  {
    id: 5,
    ad: "Mert",
    soyad: "Aydın",
    yas: 27,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?5",
  },
  {
    id: 6,
    ad: "Elif",
    soyad: "Çelik",
    yas: 23,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?6",
  },
  {
    id: 7,
    ad: "Burak",
    soyad: "Şahin",
    yas: 26,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?7",
  },
  {
    id: 8,
    ad: "Melisa",
    soyad: "Koç",
    yas: 24,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?8",
  },
  {
    id: 9,
    ad: "Can",
    soyad: "Öztürk",
    yas: 28,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?9",
  },
  {
    id: 10,
    ad: "Ece",
    soyad: "Arslan",
    yas: 20,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?10",
  },

  {
    id: 11,
    ad: "Furkan",
    soyad: "Güneş",
    yas: 23,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?11",
  },
  {
    id: 12,
    ad: "Buse",
    soyad: "Aksoy",
    yas: 22,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?12",
  },
  {
    id: 13,
    ad: "Onur",
    soyad: "Polat",
    yas: 30,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?13",
  },
  {
    id: 14,
    ad: "Seda",
    soyad: "Keskin",
    yas: 27,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?14",
  },
  {
    id: 15,
    ad: "Kaan",
    soyad: "Eren",
    yas: 24,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?15",
  },
  {
    id: 16,
    ad: "Derya",
    soyad: "Uslu",
    yas: 26,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?16",
  },
  {
    id: 17,
    ad: "Yusuf",
    soyad: "Bulut",
    yas: 21,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?17",
  },
  {
    id: 18,
    ad: "Hande",
    soyad: "Kurt",
    yas: 25,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?18",
  },
  {
    id: 19,
    ad: "Serkan",
    soyad: "Doğan",
    yas: 31,
    cinsiyet: "erkek",
    img: "https://picsum.photos/200?19",
  },
  {
    id: 20,
    ad: "Naz",
    soyad: "Yalçın",
    yas: 22,
    cinsiyet: "kadın",
    img: "https://picsum.photos/200?20",
  },
];
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput")
const container = document.querySelector("#studentList");
const sifirlaBtn = document.querySelector("#sifirla");


localStorage.setItem("students",JSON.stringify(students));






function renderStudents(list = students) {
  container.innerHTML = "";

  for (const student of list) {
    const card = document.createElement("div");

    const img = document.createElement("img");
    img.src = student.img;

    const name = document.createElement("h3");
    const yas = document.createElement("p");
    const gender = document.createElement("p");
    const deleteBtn = document.createElement("button");
    const guncelleBtn = document.createElement("button");

    name.textContent = `${student.ad} ${student.soyad}`;
    yas.textContent = student.yas;
    gender.textContent = student.cinsiyet;

    deleteBtn.textContent = "sil";
    guncelleBtn.textContent = "guncelle";

    deleteBtn.addEventListener("click", () => {
      DeleteStudent(student.id, student.ad);
    });

    guncelleBtn.addEventListener("click", () => {
      updateStudent(student.id);
    });

    card.append(
      img,
      name,
      yas,
      gender,
      deleteBtn,
      guncelleBtn
    );

    container.appendChild(card);
  }
}

renderStudents();

const AddBtn = document.querySelector("#ogrenciEkle");

AddBtn.addEventListener("click", PromtAl);
function PromtAl() {
  const ad = prompt("Öğrencinin adı:");
  const soyad = prompt("Öğrencinin soyadı:");
  const yas = Number(prompt("Öğrencinin yaşı:"));
  const cinsiyet = prompt("Cinsiyet (erkek/kadın):");

  const yeniogrenci = {
    ad,
    soyad,
    yas,
    cinsiyet,
    img: "https://picsum.photos/200",
  };
  console.log("Oluşturulan öğrenci objesi:", yeniogrenci);
  students.push(yeniogrenci);
  renderStudents();
}

function DeleteStudent(id,card,ad){

    let isOkey=confirm("silmek istediginize emin misiniz?")
    
    if(isOkey === true){
          card.remove();
   students = students.filter(student => student.id !== id);
        alert(`${ad} adli ogrenci silindi..`)

    }else{
        alert("silinmedi..")
    }
     
       renderStudents();
}

function updateStudent(id){
    
    const student=students.find(s=>s.id=== id)
    
    const newAd=prompt("yeni ad giriniz",)
    const newSoyAd=prompt("yeni Soyad giriniz",)
    const newAge=parseInt(prompt("yeni yas giriniz",))
    const newGender=prompt("cinsiyet giriniz")


  
    student.ad=newAd;
    student.soyad=newSoyAd;
    student.yas=newAge;
    student.cinsiyet=newGender;

    renderStudents();
}

searchForm.addEventListener("submit",function(e){
    e.preventDefault();
    const searchText=searchInput.value.toLowerCase();

    const filtered=students.filter(student=>
        student.ad.toLowerCase().includes(searchText)
    );

    renderStudents(filtered)
    
})

sifirlaBtn.addEventListener("click",()=>{
 renderStudents();
  
})