let vip = false;
let sales = [];

function scrollTo(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

/* VIP */
function becomeVIP(){
vip = true;
alert("💎 VIP ACTIVÉ -20%");
}

/* ACHAT */
let currentPrice = 0;

function buy(price){
currentPrice = price;

document.getElementById("payment").style.display = "block";
}

/* PAYMENT */
function confirmPay(){
let number = document.getElementById("phone").value;

if(number === ""){
alert("Entrer numéro");
return;
}

let final = vip ? currentPrice * 0.8 : currentPrice;

sales.push({
phone:number,
amount:final
});

alert("Paiement confirmé : " + final + " FCFA");

closePay();
updateAdmin();
}

function buy(price){
currentPrice = price;
document.getElementById("payment").classList.add("show");
}

function closePay(){
document.getElementById("payment").classList.remove("show");
}

/* ADMIN */
function openAdmin(){
document.getElementById("admin").style.display = "block";
updateAdmin();
}

function closeAdmin(){
document.getElementById("admin").style.display = "none";
}

function updateAdmin(){
let box = document.getElementById("sales");
box.innerHTML = "";

sales.forEach((s,i)=>{
box.innerHTML += <p>${i+1}. ${s.phone} - ${s.amount} FCFA</p>;
});