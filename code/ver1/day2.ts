//tuple

const markS: [number,string] = [444,"Piyush"]
console.log(markS[0])


//any

let a3: any = 4
console.log(a3)

a3 = "Piyush"
a3 = true
a3 = [1,"Piyush",true]
a3 = {name1:"Piyush",age:88}

//union

let a4: string|number|boolean = 67
a4 = "Piyush"

function f1():string|number|boolean{
    return "Piyush"
}

// create your own custom data type
// type aliases:
type stringORnumberORboolean = string | number | boolean
let a4C: stringORnumberORboolean = 67
function f2():stringORnumberORboolean{
    return "Piyush"
}

type stringORundifined = string|undefined
let a5C:stringORundifined = undefined

