"use strict";
class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    getSpeed() {
        return this.speed;
    }
    speedUp() {
        this.speed += 10;
        console.log(`Tăng tốc: Hiện tại tốc độ là ${this.speed} km/h`);
    }
    slowDown() {
        this.speed -= 10;
        if (this.speed < 0)
            this.speed = 0;
        console.log(`Giảm tốc: Hiện tại tốc độ là ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng lại: Hiện tại tốc độ là ${this.speed} km/h`);
    }
}
const vehicle = new Vehicle(50);
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();
