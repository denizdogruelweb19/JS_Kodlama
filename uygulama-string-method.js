let website="https://www.sadikturan.com/"
let kursAdi="Komple uygulamalı web geliştirme kursu"
let sonuc;
sonuc=website.length
sonuc=kursAdi.split(" ").length
sonuc=website.startsWith("https")
sonuc=kursAdi.includes("eğitimi")
sonuc=`${website}${kursAdi}`
console.log(sonuc)