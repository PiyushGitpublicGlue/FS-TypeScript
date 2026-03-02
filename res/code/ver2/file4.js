"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "Piyush";
const lastName = "Saxena";
let age = 56;
let isValid = true;
console.log(`this is name = ${firstName} ${lastName}, age is ${age}, is valid = ${isValid}`);
let marks = [2, 3, 4, 5];
marks.push(88);
marks.push("Piyush");
function getFullName(firstName) {
    return firstName + "Saxena";
}
let result = getFullName("Piyush");
console.log(result);
//return nothing from a function : void
function getFullName2(firstName) {
    console.log(firstName + "Saxena");
}
let result2 = getFullName2("Piyush");
console.log(result2);
//obj
let emp = {
    name1: "Piyush",
    age: 88
};
console.log(emp);
//# sourceMappingURL=file4.js.map