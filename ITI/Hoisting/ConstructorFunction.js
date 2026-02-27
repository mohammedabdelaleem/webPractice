
// A constructor function 
//  is a normal function that is used with new to create objects.

function Person(id, name){  //By convention Constructor functions start with capital letter
  this.id = id;
  this.name = name
}


let p1 = new Person(10,"Eng Mohammed")
let p2 = new Person(20,"Eng Assem ")
let p3 = new Person(30,"Eng Hassan")
let p4 = new Person(40,"Eng Max")

let persons = [p1,p2,p3,p4]

// console.log( persons)

persons.forEach(p   => {
console.log(p)
});

/*
  when we use new => JavaScript does this internally:
    1.Creates empty object {}
    2.Sets this = that object
    3.Links object to Person.prototype  // for shared memory objects
    4.Returns the object

  ((That’s what makes it a constructor call.)))
  Technically, ANY normal function can be used as constructor.
*/ 

console.log("=======================================\n\n")

// 🔹 Adding Methods (Important!)
// Wrong way (creates method per object 😬):)

function Person2(name){
  this.name = name;
  this.sayHi = ()=>console.log("HI");
}

// Better way (shared via prototype):


function Person3(name){
  this.name = name
}

// instance method
Person3.prototype.sayHi = ()=>console.log("HI") 
// Now all instances share ONE function in memory.


// static method 
Person3.CreatedObjectsCount= ()=>{
  console.log("Hello From static method - constructor function" )
}


const pp1 = new Person3("Hashim")
console.log(pp1.name)
pp1.sayHi() 
Person3.CreatedObjectsCount();

// class
/* 
class Person {
  constructor(name) {
    this.name = name;
  }

  sayHi() { // consise method 
    console.log("Hi");
  }
}

*/


// forgot new 
function Person4(name) {
  this.name = name;
}

const l = Person4("Ali"); // 😬 this = window (in non-strict mode)


/// Arrow Functions Cannot Be Constructors