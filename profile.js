// profile.js - ბეჭდავს არაგორნის პროფილის ბარათს

// const: ფაქტები, რომლებიც არ იცვლება
const firstName = "Aragorn";
const childhoodHome = "Rivendell";
const swordName = "Anduril";

// let: ფაქტები, რომლებიც შეიძლება შეიცვალოს 
let age = 87;
let warsFought = 3;
let elvesBefriended = 5;
let isKing = false;

// პროფილის ბარათი
console.log(`I am ${firstName}, raised in ${childhoodHome}.`);
console.log(`I am ${age} years old and my sword is ${swordName}.`);
console.log(`Wars fought: ${warsFought}`);
console.log(`Elves befriended: ${elvesBefriended}`);
console.log(`Am I king? ${isKing}`);

// ბეჭდის ომი დასრულდა: ომებს ვუმატებთ 1-ს და არაგორნი მეფე ხდება
warsFought = warsFought + 1;
isKing = true;
console.log(`Wars fought now: ${warsFought}`);
console.log(`Am I king now? ${isKing}`);

// სამი ცვლადის ტიპი
console.log(`typeof firstName: ${typeof firstName}`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof isKing: ${typeof isKing}`);