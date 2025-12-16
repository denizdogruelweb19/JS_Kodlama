let kursAdi="Komple Uygulamalı Web Geliştirme Eğitimi";
let sonuc;
sonuc=kursAdi.toLowerCase();
sonuc=kursAdi.toUpperCase();
sonuc=kursAdi.length;
/*

Touppercase->büyükharf
tolowercase->küçükharf
length->uzunluk
slice->belirli karaktere kadar alır
sbstring->slice ile aynı işlemi görür
indexof->indexsi arar
trim->boşlukları siler
split->stringi diziye çevirir
*/
sonuc=kursAdi[0]
sonuc=kursAdi[1]
sonuc=kursAdi.slice(0,6)
sonuc=kursAdi.slice(10);
sonuc=kursAdi.slice(-10);
sonuc=kursAdi.substring(0,6);
sonuc=kursAdi.replace("Eğitimi","kursu")
sonuc=kursAdi.trim();
sonuc=kursAdi.indexOf("Komple")
sonuc=kursAdi.split(" ")
sonuc=kursAdi.split(" ")[0]
sonuc=kursAdi.split(" ")[3]
console.log(sonuc)