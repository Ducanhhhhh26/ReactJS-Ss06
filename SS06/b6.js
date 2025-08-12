"use strict";
class Student {
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
    getName() {
        return this.name;
    }
    getId() {
        return this.id;
    }
}
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        this.students.forEach((student) => {
            console.log(`Tên: ${student.getName()}, ID: ${student.getId()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudentsByName(name) {
        return this.students.filter(student => student.getName().toLowerCase().includes(name.toLowerCase()));
    }
    addStudentInClass(allStudents, studentId) {
        const student = allStudents.find(student => student.getId() === studentId);
        if (student) {
            this.addStudent(student); // Thêm sinh viên vào lớp học
        }
    }
}
// Ví dụ sử dụng
const allStudents = [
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
