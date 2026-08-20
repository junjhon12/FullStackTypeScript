namespace Interfacenamespace {
  interface Thing {
    name: string;
    getFullName: () => string;
  }
  interface Vehicle extends Thing {
    wheelCount: number;
    updateWheelCount: (newWheelCount: number) => void;
    showNumberOfWheels: () => void;
  }
  class Motocycle implements Vehicle {
    name: string;
    wheelCount: number = 0;
    constructor(name: string) {
      this.name = name;
    }
    updateWheelCount(newWheelCount: number) {
      this.wheelCount = newWheelCount;
      console.log(`Motocycle has ${this.wheelCount}`);
    }
    showNumberOfWheels() {
      console.log(`Motocycle has ${this.wheelCount} wheels`);
    }
    getFullName(){
      return "MC-" + this.name;
    }
  }
  const moto = new Motocycle("beginner-cycle");
  console.log(moto.getFullName());
}