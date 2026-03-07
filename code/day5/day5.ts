type stringORnumber = string | number
//let data = 8
let data = "Piyush"

// function as type (type allise)
type functionWithTwoInputs = (a: number, b:number)=>number

type functionWithNumberArray = (a:number[])=>number

function calculate(n1:number, n2:number,cb:functionWithTwoInputs):functionWithNumberArray{
    const result = cb(n1,n2)
    console.log(`Res is : ${result}`)

    function analyse(a:number[]):number{
        return a[0]+a[1]
    }

    return analyse
}

const add:functionWithTwoInputs = function (a:number, b:number):number{
    return a+b
}

function minus(a:number, b:number){
    return a-b
}

function print(){
    console.log("Hi!!")
}

const val = calculate(5,6,minus)
console.log(val)
