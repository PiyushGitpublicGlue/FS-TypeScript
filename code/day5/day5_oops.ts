class Employee{

    public firstName:string
    private YOB:number

    constructor(firstName:string, YOB:number){
        this.firstName = firstName
        this.YOB = YOB
    }

    public getFullName(lastName:string):string{
        return `${this.firstName} ${lastName}`
    }

    private calculateAge():number{
        return 2026-this.YOB
    }
}

const emp1:Employee = new Employee("Piyush", 1990)
console.log(emp1.getFullName("Saxena"))
console.log(emp1.calculateAge())
console.log(emp1.firstName)
console.log(emp1.YOB)