class Student1 {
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

    setName(newName: string): void {
        this.name = newName;
    }
}

class Classroom1 {
    private students: Student1[] = [];

    showStudents(): void {
        this.students.forEach((student) => {
            console.log(`Tên: ${student.getName()}, ID: ${student.getId()}`);
        });
    }

    addStudent(student: Student1): void {
        this.students.push(student);
    }

    filterStudentsByName(name: string): Student1[] {
        return this.students.filter(student =>
            student.getName().toLowerCase().includes(name.toLowerCase())
        );
    }

    addStudentInClass(allStudents: Student1[], studentId: string): void {
        const student = allStudents.find(student => student.getId() === studentId);
        if (student) {
            this.addStudent(student);
        }
    }

    removeStudent(studentId: string): void {
        const initialLength = this.students.length;
        this.students = this.students.filter(student => student.getId() !== studentId);
        if (this.students.length < initialLength) {
            console.log(`✅ Đã xóa sinh viên có ID: ${studentId}`);
        } else {
            console.log(`❌ Không tìm thấy sinh viên có ID: ${studentId}`);
        }
    }

    editStudent(studentId: string, newName: string): void {
        const student = this.students.find(student => student.getId() === studentId);
        if (student) {
            student.setName(newName);
            console.log(`✅ Đã cập nhật tên cho sinh viên có ID: ${studentId} thành ${newName}`);
        } else {
            console.log(`❌ Không tìm thấy sinh viên có ID: ${studentId}`);
        }
    }
}

// Ví dụ sử dụng đã được cập nhật
const allStudents1: Student1[] = [
    new Student1("Alice", "1"),
    new Student1("Bob", "2"),
    new Student1("Charlie", "3")
];

const classroom1 = new Classroom1();
classroom1.addStudentInClass(allStudents1, "1");
classroom1.addStudentInClass(allStudents1, "2");

console.log("\n--- Sinh viên trong lớp học ban đầu: ---");
classroom1.showStudents();

console.log("\n--- Chỉnh sửa tên sinh viên có ID '2' (Bob -> Robert): ---");
classroom1.editStudent("2", "Robert");

console.log("\n--- Sinh viên trong lớp học sau khi chỉnh sửa: ---");
classroom1.showStudents();

console.log("\n--- Xóa sinh viên có ID '1' (Alice): ---");
classroom1.removeStudent("1");

console.log("\n--- Sinh viên trong lớp học sau khi xóa: ---");
classroom1.showStudents();

console.log("\n--- Lọc sinh viên theo tên có chữ 'o': ---");
const filteredStudents1 = classroom1.filterStudentsByName("o");
filteredStudents1.forEach(student => {
    console.log(`Tên: ${student.getName()}, ID: ${student.getId()}`);
});