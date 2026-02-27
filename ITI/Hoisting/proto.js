function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = ()=> console.log("Hiiiiii")

console.log(Person.prototype);


let p = new Person("Mohammed");

// console.log(p.__proto__ === Person.prototype); // true
console.log(p.__proto__); // true

console.log(p.dfdf)