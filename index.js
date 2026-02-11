let num1 = 0;
let num2 = 0;

let score1El = document.getElementById("score1-el");
let score2El= document.getElementById("score2-el");

score1El.textContent = num1;
score2El.textContent = num2;


function add(){
 num1 +=1;
score1El.textContent =num1; 
    
}
function add2(){
 num1 +=2;
score1El.textContent =num1; 
    
}
function add3(){
 num1 +=3;
score1El.textContent =num1; 
    
}
function add1(){
    num2 +=1;
    score2El.textContent = num2;
}
function add22(){
    num2 +=2;
    score2El.textContent = num2;
}
function add33(){
    num2 +=3;
    score2El.textContent = num2;
}
