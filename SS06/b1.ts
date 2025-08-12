abstract class Shape {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    getName(): string {
        return this.name;
    }   
    abstract getSize(): string;

}
class retangle extends Shape {
    width: number;
    height: number;
    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): string {
        return `Hình chữ nhật ${this.getName()} có kích thước ${this.width} x ${this.height}`;
    }
}