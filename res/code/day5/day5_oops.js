class Employee {
    constructor(firstName, YOB) {
        this.firstName = firstName;
        this.YOB = YOB;
    }
    getFullName(lastName) {
        return `${this.firstName} ${lastName}`;
    }
    calculateAge() {
        return 2026 - this.YOB;
    }
}
const emp1 = new Employee("Piyush", 1990);
console.log(emp1.getFullName("Saxena"));
console.log(emp1.calculateAge());
//export {};
//# sourceMappingURL=day5_oops.js.map