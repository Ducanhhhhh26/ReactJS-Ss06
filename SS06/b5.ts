interface changeSpeed {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}
class Vehicle implements changeSpeed {
    private speed: number;
    constructor(speed: number) {
        this.speed = speed;
    }
    getSpeed(): number {
        return this.speed;
    }
    speedUp(): void {
        this.speed += 10;
        console.log(`Tăng tốc: Hiện tại tốc độ là ${this.speed} km/h`);
    }
    slowDown(): void {
        this.speed -= 10;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giảm tốc: Hiện tại tốc độ là ${this.speed} km/h`);
    }
    stop(): void {
        this.speed = 0;
        console.log(`Dừng lại: Hiện tại tốc độ là ${this.speed} km/h`);
    }

}
const vehicle = new Vehicle(50);
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();