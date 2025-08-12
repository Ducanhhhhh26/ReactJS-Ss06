"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    getType() {
        return this.type;
    }
}
class Partime extends Job {
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    printType() {
        console.log(`Loại công việc: ${this.getType()}`);
    }
    calculateSalary() {
        return this.workingHour * 30000;
    }
}
class Fulltime extends Job {
    constructor() {
        super("Full-time");
        this.salary = 10000000;
    }
    printType() {
        console.log(`Loại công việc: ${this.getType()}`);
    }
    calculateSalary() {
        return this.salary;
    }
}
const partimeJob = new Partime(160);
const fulltimeJob = new Fulltime();
partimeJob.printType();
console.log(`Lương part-time: ${partimeJob.calculateSalary()} VND`);
fulltimeJob.printType();
console.log(`Lương full-time: ${fulltimeJob.calculateSalary()} VND`);
