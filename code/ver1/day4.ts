let lastName = "Saxena"
const age1 = 55
var officeAddress = "Noida"

//functions declaration
function calc(a:number):number{
    return a+100
}

//anonymus function 
const calc2 = function (a:number):number{
    return a+200
}

//arrow function
const calc3 = (a:number):number=>{
    return a+300
}

calc(100)
calc2(200)
let output:number = calc3(300)


function add(a:number, b:number=9):number{
    return a+b
}

const addresult = add(41)
console.log(addresult)

function subtract(a:number, b?:number):number{
    console.log(b)
    return a+b
}

const subtractresult = subtract(4)
console.log(subtractresult)

//pass function as a parameter
function f1(a:number,cb:Function){
    console.log(a)
    cb()
}

f1(5,()=>console.log("Hello World"))
f1(5,6)



function func1(a:number, b:number):boolean{
    return true
}

//functions as type

type functype1 = (a:number,b:number)=>boolean

const lastName1:string|number = "Saxena"