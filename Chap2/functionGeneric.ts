/** unction getLength<T>(arg: T): number {
  if (arg.hasOwnProperty("length")) {
    return arg["length"];
  }
  return 0;
}

console.log(getLength<number>(22));
console.log(getLength("Hello world.")); */

interface Haslength {
  length: number;
}
function getLength<T extends Haslength>(arg: T): number {
  return arg.length;
}

console.log(getLength<number>(22));
console.log(getLength("Hello world."));