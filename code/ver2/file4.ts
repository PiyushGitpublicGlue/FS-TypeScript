let firstName:string = "Piyush"
const lastName:string = "Saxena"
let age:number = 56
let isValid:boolean = true


console.log(`this is name = ${firstName} ${lastName}, age is ${age}, is valid = ${isValid}`)

let marks:number[] = [2,3,4,5]
marks.push(88)
marks.push("Piyush")

function getFullName(firstName:string):string{
    return firstName+ "Saxena"
}

let result:string = getFullName("Piyush")

console.log(result)

//return nothing from a function : void
function getFullName2(firstName:string):void{
    console.log(firstName+ "Saxena")
}

let result2:void = getFullName2("Piyush")

console.log(result2)

//obj

let emp:{name1:string,age:number} = {
    name1:"Piyush",
    age:88
}

console.log(emp)

