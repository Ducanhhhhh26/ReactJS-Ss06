abstract class Job {
    private type: string;
    constructor(type: string) {
        this.type = type;
    }
    abstract printType(): void;
    getType(): string {
        return this.type;
    }
    abstract calculateSalary(): number;
}
class Partime extends Job {
    private workingHour: number;

    constructor( workingHour: number) {
        super("Part-time");
        this.workingHour = workingHour;
    }

    printType(): void {
        console.log(`Loại công việc: ${this.getType()}`);
    }

    calculateSalary(): number {
        
        return this.workingHour * 30000
    }
}
class Fulltime extends Job {
    private salary: number;

    constructor() {
        super("Full-time");
        this.salary = 10000000;
    }

    printType(): void {
        console.log(`Loại công việc: ${this.getType()}`);
    }

    calculateSalary(): number {
        return this.salary;
    }
}
const partimeJob = new Partime(160);
const fulltimeJob = new Fulltime();
partimeJob.printType();
console.log(`Lương part-time: ${partimeJob.calculateSalary()} VND`);
fulltimeJob.printType();
console.log(`Lương full-time: ${fulltimeJob.calculateSalary()} VND`);
