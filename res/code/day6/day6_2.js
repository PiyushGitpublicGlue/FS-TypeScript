class Person {
    constructor(name) {
        this.name = name;
        console.log(`parent constructor ${this.name}`);
    }
    printInfo(name) {
        console.log(name);
    }
}
class Men extends Person {
    constructor(name) {
        super(name);
    }
    runBusiness() {
        console.log("In men class runBusiness abstract method");
    }
}
const p1 = new Men("Piyush");
p1.printInfo("Saxena");
p1.runBusiness();
//export {};
//# sourceMappingURL=day6_2.js.map