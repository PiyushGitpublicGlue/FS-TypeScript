abstract class Person{

    name
    constructor(name:string){
        this.name = name
        console.log(`parent constructor ${this.name}`)
    }

    public printInfo(name:string):void{
        console.log(name)
    }

    abstract runBusiness():void
}

class Men extends Person{

    constructor(name: string){
        super(name)
    }
    public runBusiness(): void {
        console.log("In men class runBusiness abstract method")
    }
}

const p1 = new Men("Piyush")
p1.printInfo("Saxena")
p1.runBusiness()