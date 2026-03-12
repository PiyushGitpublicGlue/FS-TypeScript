class Animal{
    public id: number
    private firstName: string
    protected lastName: string
    constructor(id: number, firstName: string, lastName:string){
        this.id = id
        this.firstName = firstName
        this.lastName = lastName
    }

    public eat():void{
        console.log("Animal is eating")
    }

    public walk():void{
        console.log("Animal is walking")
    }

}

class Dog extends Animal{

    constructor(){
        super(18, "Tom", "Jerry")
        console.log("This is dog class")
    }

    public sleep(){
        console.log("Dog is sleeping")
        console.log(this.id)
        //console.log(this.firstName)
        console.log(this.lastName)
    }

    public eat():void{
        console.log("Dog is eating")
    }

}

const tom = new Dog()
tom.eat()
//console.log(tom.id)
//tom.sleep()

/*
const animal = new Animal(2, "Tom", "Jerry")
animal.walk()
animal.id
animal.firstName
animal.lastName
*/