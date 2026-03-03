let lastName = "Saxena";
const age1 = 55;
var officeAddress = "Noida";
//functions declaration
function calc(a) {
    return a + 100;
}
//anonymus function 
const calc2 = function (a) {
    return a + 200;
};
//arrow function
const calc3 = (a) => {
    return a + 300;
};
calc(100);
calc2(200);
let output = calc3(300);
function add(a, b = 9) {
    return a + b;
}
const addresult = add(41);
console.log(addresult);
function subtract(a, b) {
    console.log(b);
    return a + b;
}
const subtractresult = subtract(4);
console.log(subtractresult);
//export {};
//# sourceMappingURL=day4.js.map