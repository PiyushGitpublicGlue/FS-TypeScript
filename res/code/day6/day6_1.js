class Animal {
    constructor(id, firstName, lastName) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
    }
    eat() {
        console.log("Animal is eating");
    }
    walk() {
        console.log("Animal is walking");
    }
}
class Dog extends Animal {
    constructor() {
        super(18, "Tom", "Jerry");
        console.log("This is dog class");
    }
    sleep() {
        console.log("Dog is sleeping");
        console.log(this.id);
        //console.log(this.firstName)
        console.log(this.lastName);
    }
    eat() {
        console.log("Dog is eating");
    }
}
const tom = new Dog();
tom.eat();
//export {};
//console.log(tom.id)
//tom.sleep()
/*
const animal = new Animal(2, "Tom", "Jerry")
animal.walk()
animal.id
animal.firstName
animal.lastName
*/ 
//# sourceMappingURL=day6_1.js.map