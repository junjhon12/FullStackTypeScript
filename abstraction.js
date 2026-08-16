"use strict";
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    canDrive() {
        console.log("user is", this.name);
        if (this.age >= 16) {
            console.log("allow to drive");
        }
        else {
            console.log("can't drive");
        }
    }
}
const john = new Person("john", 15);
john.canDrive();
