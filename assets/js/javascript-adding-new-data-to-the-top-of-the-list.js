/*
Aşağıda bir yapılacaklar listesi bulunmaktadır.

let tasks = ["Kod yaz", "Toplantıya gir", "Mail gönder"];

    Kullanıcıdan prompt ile bir acil görev alınız
    Bu görevi listenin başına unshift() ile ekleyiniz

Güncel görev listesini console'a yazdırınız
unshift
*/

let tasks = ["Kod yaz", "Toplantıya gir", "Mail gönder"];

console.log(`Görev Listesi : ${tasks}`);

let userTask = prompt("Görevi Giriz");

tasks.unshift(userTask);

console.log(`Guncel Gorev Listesi : ${tasks}`);