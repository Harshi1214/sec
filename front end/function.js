console.log("calculator of 4 operations")
let a=5;
let b=4;
function addition(a,b) {
    return a + b;
}
function subtraction(a,b) {
    return a - b;
}
function multiplication(a,b) {
    return a * b;
}
function division(a,b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}
let add=addition(a,b);
let sub=subtraction(a,b);
let mul=multiplication(a,b);
let div=division(a,b);
console.log("addition:"+add);
console.log("subtraction:"+sub);
console.log("multiplication:"+mul);
console.log("division:"+div);
let amount=2000;
let rate=20;
let time=40;
function compoundintrest(amount,rate,time){
    return amount*(Math.pow((1+rate/100),time));
}
let ci= compoundintrest(amount,rate,time)
console.log("compoundintrest:"+ci)
age = 21
if(age>=18){
    console.log("you are eligible")
} else{
    console.log("you are not eligible")
}
let score = 75;
if (score >= 90) {
    console.log("Grade: A");
 } else if(score >=80) {
    console.log("Grade:B");
 } else if(score >= 70) {
    console.log("Grade:C");
} else {
    console.log("Grade: F");
}
//a >> b
//sp = 30 
//every 10 sp = sp *2
//max speed = 120
//he travelled for 96 mins 


let speed = 30 ;
let distance = 0;
for(i=10;i<=90;i+=10){
    distance = distance+speed/6;
    if(speed<120){
        speed*=2;
    }
}
distance = distance + speed/10
console.log(distance);


