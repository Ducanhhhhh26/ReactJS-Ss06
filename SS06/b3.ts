// Method (Phương thức thông thường):

// Là phương thức được định nghĩa đầy đủ trong một lớp, có cả mã thực thi (implementation).
// Có thể được gọi trực tiếp từ các đối tượng của lớp hoặc từ các lớp con.
// Không bắt buộc các lớp con phải ghi đè (override) phương thức này.
// Ví dụ:
class Example {
    greet(): void {
        console.log("Hello from Example class!");
    }
}
const example = new Example();
example.greet(); // Output: Hello from Example class!
// Abstract Method (Phương thức trừu tượng):

// Là phương thức chỉ được khai báo trong một lớp trừu tượng (abstract class), không có mã thực thi (chỉ có chữ ký phương thức).
// Bắt buộc các lớp con kế thừa từ lớp trừu tượng phải triển khai (implement) phương thức này, nếu không sẽ báo lỗi.
// Thường được sử dụng để định nghĩa một giao thức chung mà các lớp con phải tuân theo.
abstract class AbstractExample {
    abstract greet(): void; // Phương thức trừu tượng
}
class ConcreteExample extends AbstractExample {
    greet(): void {
        console.log("Hello from ConcreteExample class!");
    }
}
const concreteExample = new ConcreteExample();
concreteExample.greet(); // Output: Hello from ConcreteExample class!