// Take vehicle details from user when page loads
const name = prompt("Enter vehicle name");
const hp = parseFloat(prompt("Enter horsepower (hp)"));
const topSpeed = parseFloat(prompt("Enter top speed"));

// Vehicle Class
class Vehicle {
    constructor(name, hp, topSpeed) {
        this.name = name;
        this.hp = hp;
        this.topSpeed = topSpeed;
        this.speed = 0.0;
        this.interval = null;
    }

    // Update speed on screen
    updateSpeed() {
        document.getElementById("speed").innerText = this.speed.toFixed(1);
    }

    // START: turn speed green
    start() {
        const speedEl = document.getElementById("speed");
        speedEl.classList.remove("red");
        speedEl.classList.add("green");
    }

    // ACCELERATE while button is pressed
    accelerate() {
        this.stopMotion();
        this.interval = setInterval(() => {
            this.speed += (this.hp / 5) * 0.01; // smooth acceleration

            if (this.speed > this.topSpeed) {
                this.speed = this.topSpeed;
            }

            this.updateSpeed();
        }, 10);
    }

    // BRAKE while button is pressed
    brake() {
        this.stopMotion();
        this.interval = setInterval(() => {
            this.speed -= (this.hp / 2) * 0.01; // smooth braking

            if (this.speed < 0) {
                this.speed = 0;
            }

            this.updateSpeed();
        }, 10);
    }

    // Stop acceleration or braking
    stopMotion() {
        clearInterval(this.interval);
    }

    // STOP: reset speed to 0.0 and red
    stop() {
        this.stopMotion();
        this.speed = 0.0;
        this.updateSpeed();

        const speedEl = document.getElementById("speed");
        speedEl.classList.remove("green");
        speedEl.classList.add("red");
    }
}

// Create vehicle object
const vehicle = new Vehicle(name, hp, topSpeed);

// Display vehicle name
document.getElementById("vehicleName").innerText =
    "Vehicle: " + vehicle.name;
