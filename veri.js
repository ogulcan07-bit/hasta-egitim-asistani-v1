/* Hasta Eğitim Asistanı — içerik verisi.
   Bir hekimin görüşüyle sadeleştirildi (Aralık 2026): her ilaç için yalnızca ne için kullanıldığı kısaca yazılır.
   Doz, birlikte kullanım (etkileşim), "şundan kaçının" gibi kişiye göre değişen bilgiler bilinçli olarak yer almaz.
   İlaçlar her zaman doktora danışarak kullanılır. */
window.VERI = {
gozden: "Aralık 2026",
ilaclar: [
{ id: "amlodipin", ad: "Amlodipin", diger: ["Nifedipin", "Lerkanidipin"], grup: "Tansiyon", ne: "Tansiyonu düşürür. Bazı göğüs ağrısı (anjina) türlerinde de kullanılır." },
{ id: "acei", ad: "Ramipril", diger: ["Enalapril", "Lisinopril", "Perindopril", "Kaptopril"], grup: "Tansiyon", ne: "Tansiyonu düşürür, kalbi ve böbrekleri korur. Kalp yetersizliği ve şeker hastalığında da kullanılır." },
{ id: "arb", ad: "Losartan", diger: ["Valsartan", "İrbesartan", "Kandesartan", "Telmisartan", "Olmesartan"], grup: "Tansiyon", ne: "Tansiyonu düşürür, kalbi ve böbrekleri korur." },
{ id: "tiyazid", ad: "Hidroklorotiyazid", diger: ["İndapamid", "Klortalidon"], grup: "Tansiyon", ne: "Vücuttan fazla tuz ve suyu atarak tansiyonu düşürür." },
{ id: "betabloker", ad: "Metoprolol", diger: ["Bisoprolol", "Nebivolol", "Karvedilol"], grup: "Kalp", ne: "Kalp hızını yavaşlatır, kalbin yükünü azaltır. Tansiyon, kalp yetersizliği, ritim bozukluğu ve kalp krizi sonrasında kullanılır." },
{ id: "diltiazem", ad: "Diltiazem", diger: ["Verapamil"], grup: "Kalp", ne: "Kalp hızını yavaşlatır ve tansiyonu düşürür. Ritim bozukluğu ve göğüs ağrısında kullanılır." },
{ id: "furosemid", ad: "Furosemid", diger: ["Torasemid"], grup: "Kalp", ne: "Vücuttaki fazla suyu atar. Kalp yetersizliğinde nefes darlığını ve bacak şişliğini azaltır." },
{ id: "spironolakton", ad: "Spironolakton", diger: ["Eplerenon"], grup: "Kalp", ne: "Kalp yetersizliğinde kalbi korur; vücuttaki fazla suyu atar." },
{ id: "aspirin", ad: "Asetilsalisilik asit (düşük doz)", diger: [], grup: "Kan sulandırıcı", ne: "Kanın pıhtılaşmasını azaltır; kalp krizi ve inme geçirmiş kişilerde yenisini önlemeye yardım eder." },
{ id: "klopidogrel", ad: "Klopidogrel", diger: ["Tikagrelor", "Prasugrel"], grup: "Kan sulandırıcı", ne: "Kanın pıhtılaşmasını azaltır. Stent takılan ya da kalp krizi, inme geçiren kişilerde kullanılır." },
{ id: "varfarin", ad: "Varfarin", diger: [], grup: "Kan sulandırıcı", ne: "Kanın pıhtılaşmasını azaltır; inme ve pıhtı oluşumunu önler." },
{ id: "doak", ad: "Apiksaban", diger: ["Rivaroksaban", "Edoksaban", "Dabigatran"], grup: "Kan sulandırıcı", ne: "Kanın pıhtılaşmasını azaltır; ritim bozukluğunda inmeyi ve bacak-akciğer pıhtılarını önler." },
{ id: "statin", ad: "Atorvastatin", diger: ["Rosuvastatin", "Simvastatin", "Pravastatin"], grup: "Kolesterol", ne: "Kolesterolü düşürür; kalp krizi ve inme riskini azaltır." },
{ id: "digoksin", ad: "Digoksin", diger: [], grup: "Kalp", ne: "Kalbin pompalamasını destekler ve bazı ritim bozukluklarında kalp hızını yavaşlatır." },
{ id: "amiodaron", ad: "Amiodaron", diger: [], grup: "Kalp", ne: "Kalp ritim bozukluklarını kontrol altına alır." },
{ id: "nitrat", ad: "İzosorbid mononitrat", diger: ["Nitrogliserin"], grup: "Kalp", ne: "Kalp damarlarını genişletir, göğüs ağrısını önler." },
{ id: "metformin", ad: "Metformin", diger: [], grup: "Şeker", ne: "Kan şekerini düşürür. Tip 2 diyabette kullanılır." },
{ id: "sulfonilure", ad: "Gliklazid", diger: ["Glimepirid"], grup: "Şeker", ne: "Pankreastan insülin salgısını artırarak kan şekerini düşürür." },
{ id: "sglt2", ad: "Empagliflozin", diger: ["Dapagliflozin"], grup: "Şeker", ne: "Fazla şekerin idrarla atılmasını sağlar. Kalp yetersizliği ve böbrek hastalığında da kullanılır." },
{ id: "dpp4", ad: "Sitagliptin", diger: ["Vildagliptin", "Linagliptin", "Saksagliptin"], grup: "Şeker", ne: "Kendi insülininizin yemeklerden sonra daha iyi çalışmasına yardım ederek kan şekerini düşürür." },
{ id: "insulin", ad: "İnsülin (bazal)", diger: ["Glarjin", "Detemir", "Degludek", "NPH"], grup: "Şeker", ne: "Vücudun gün boyu ihtiyaç duyduğu temel insülini sağlar." },
{ id: "levotiroksin", ad: "Levotiroksin", diger: [], grup: "Tiroid", ne: "Tiroid hormonu eksik olanlarda, tiroid bezinin yeterince üretemediği hormonu yerine koyar." },
{ id: "ppi", ad: "Pantoprazol", diger: ["Omeprazol", "Esomeprazol", "Lansoprazol", "Rabeprazol"], grup: "Mide", ne: "Mide asidini azaltır; reflü ve ülserde kullanılır." },
{ id: "parasetamol", ad: "Parasetamol", diger: [], grup: "Ağrı kesici", ne: "Ağrıyı ve ateşi azaltır." },
{ id: "nsaid", ad: "İbuprofen", diger: ["Naproksen", "Diklofenak", "Deksketoprofen", "Etodolak"], grup: "Ağrı kesici", ne: "Ağrı, ateş ve iltihabı azaltır." },
{ id: "alendronat", ad: "Alendronat", diger: ["Risedronat"], grup: "Kemik", ne: "Kemik erimesini (osteoporozu) yavaşlatır, kırık riskini azaltır." },
{ id: "tamsulosin", ad: "Tamsulosin", diger: ["Alfuzosin", "Silodosin"], grup: "Prostat", ne: "Prostat büyümesine bağlı idrar yapma güçlüğünü azaltır." },
{ id: "kalsiyum", ad: "Kalsiyum ve demir takviyeleri", diger: ["Kalsiyum karbonat", "Demir sülfat", "Magnezyum"], grup: "Takviye", ne: "Kemik sağlığı (kalsiyum) ya da kansızlık (demir) için kullanılır." }
],
kaynaklar: [
"T.C. Sağlık Bakanlığı TİTCK onaylı Kısa Ürün Bilgileri (KÜB) ve Kullanma Talimatları (KT).",
"Dünya Sağlık Örgütü. Adherence to Long-Term Therapies: Evidence for Action. 2003.",
"Ulusal Zehir Danışma Merkezi (UZEM): 114."
]
};
