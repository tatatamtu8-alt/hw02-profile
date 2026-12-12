// profile.js - my profile card
const firstName = "Tamta";
const lastName = "Ekhvaia";
const city = "Rustavi";
const favoriteColor = "pink";
const isStudent = true;
let age = 38;
let sessionsDone = 1;

//update the sessionsDone variable
sessionsDone = sessionsDone + 1;

console.log (`Hi, I am ${firstName} ${lastName}.`);
console.log (`I am ${age} years old.`);
console.log (`I am from ${city}.`);
console.log (`My favorite color is ${favoriteColor}.`);
console.log (`I am a student: ${isStudent}`);
console.log (`Sessions done: ${sessionsDone}`);

//print data types
console.log (typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);