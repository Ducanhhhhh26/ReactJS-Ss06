class Student {
    private name: string;
    private id: string;

    constructor(name: string, id: string) {
        this.name = name;
        this.id = id;
    }

    getName(): string {
        return this.name;
    }

    getId(): string {
        return this.id;
    }
}

class Classroom {
    private students: Student[] = [];

    showStudents(): void {
        this.students.forEach((student) => {
            console.log(`Tên: ${student.getName()}, ID: ${student.getId()}`);
        });
    }

    addStudent(student: Student): void {
        this.students.push(student);
    }

    filterStudentsByName(name: string): Student[] {
        return this.students.filter(student => 
            student.getName().toLowerCase().includes(name.toLowerCase())
        );
    }

    addStudentInClass(allStudents: Student[], studentId: string): void {
    const student = allStudents.find(student => student.getId() === studentId);
    if (student) {
        this.addStudent(student); // Thêm sinh viên vào lớp học
    }
}
}

// Ví dụ sử dụng
const allStudents: Student[] = [
    new Student("Alice", "1"),
    new Student("Bob", "2"),
    new Student("Charlie", "3")
];

const classroom = new Classroom();
classroom.addStudentInClass(allStudents, "1");
classroom.addStudentInClass(allStudents, "2");

console.log("Students in Classroom:");
classroom.showStudents();

const filteredStudents = classroom.filterStudentsByName("a");
console.log("Filtered Students:");
filteredStudents.forEach(student => {
    console.log(`Tên: ${student.getName()}, ID: ${student.getId()}`);
});
