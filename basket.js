let num1 = document.getElementById("scoreA");
let num2 = document.getElementById("scoreB");
let num = document.getElementById("final");


let numero1=0;
let numero2=0;

function free1() {
   numero1+=1
   num1.textContent=numero1;
}
function free2() {
   numero2+=1
   num2.textContent=numero2;
}
function basket1() {
   numero1+=2
   num1.textContent=numero1;
}
function basket2() {
   numero2+=2
   num2.textContent=numero2;
}
function wow1() {
   numero1+=3
   num1.textContent=numero1;
}
function wow2() {
   numero2+=3
   num2.textContent=numero2;
}
let chaine="";
function reset() {
   chaine=numero1+"-"+numero2;
   num.textContent="le score final est "+chaine;
   chain=""
   numero2=0;
   numero1=0
   num2.textContent=numero2;
   num1.textContent=numero1;
  
}