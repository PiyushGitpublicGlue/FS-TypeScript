class Employee{
    #empid: number

    constructor(empid: number){
        this.#empid = empid
    }

    public setEmpId(empid: number):void{
        this.#empid = empid
    }

    public getEmpId():number{
        return this.#empid
    }
}

const emp1 = new Employee(12)
console.log(emp1)