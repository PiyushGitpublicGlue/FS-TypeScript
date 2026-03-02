var firstName = "Piyush";
var lastName = "Saxena";
var age = 56;
var isValid = true;
console.log("this is name = ".concat(firstName, " ").concat(lastName, ", age is ").concat(age, ", is valid = ").concat(isValid));
var marks = [2, 3, 4, 5];
marks.push(88);
marks.push("Piyush");
function getFullName(firstName) {
    return firstName + "Saxena";
}
var result = getFullName("Piyush");
console.log(result);
//return nothing from a function : void
function getFullName2(firstName) {
    console.log(firstName + "Saxena");
}
var result2 = getFullName2("Piyush");
console.log(result2);
//obj
var emp = {
    name1: "Piyush",
    age: 88
};
console.log(emp);
