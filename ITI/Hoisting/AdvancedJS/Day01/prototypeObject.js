
// console.log(Object.prototype);
// console.log(Object.prototype.__proto__);
// console.log(Object.prototype.constructor);

var obj = {Id:1000, Name:"Aliaa"}
var obj2 = {Id:2000, Name:"Kamal"}
var obj3 = {Address:"Cairo"}

// console.log(Object.prototype);
// console.log(obj.__proto__);
// console.log(obj.__proto__.constructor);


// Object.prototype.toString = function(){return `Aboda byqul elaaaaaaaah😂😂😂`} // not recommended 

// console.log(obj.toString());

// obj.toString = function(){
//   return `{ ${this.Id} , ${this.Name} }`
// }

// console.log(obj.toString());


// console.log(obj2.toString());

Object.setPrototypeOf(obj3,obj)
 obj2 = Object.create(obj3)

console.log(Object.prototype.isPrototypeOf(obj));
console.log(obj3.__proto__.isPrototypeOf(obj));
console.log(obj.__proto__.isPrototypeOf(obj3));
