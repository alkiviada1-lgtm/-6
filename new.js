let images = [
    "https://www.onetwotrip.com/ru/blog/wp-content/uploads/2023/08/shutterstock_608911916.jpg",
    "https://cdn.ingos.ru/images/blog/keniya.jpg",
    "https://best-of-africa.ru/wp-content/uploads/2020/02/madikwe-game-reserve-hero.jpg",
    "https://africatravel.africa/wp-content/uploads/2023/12/park_kruger_short1.jpg",
    "https://sharkyadventure.com/wp-content/uploads/2024/08/iStock-478924237.jpg",
    "https://opis-cdn.tinkoffjournal.ru/mercury/main_tanzania.a0rwei.jpg",
    "https://www.connectafricansafaris.com/gallery/6655c8931feb36.18217468.png",
   
     
];   
    

let index = 0;
let btn = document.querySelector("button");
let slide = document.getElementById("slide");

btn.addEventListener("click", function(){
    index = index + 1
    if (index > 6){
        index = 0
    }
    slide.src = images[index];
})