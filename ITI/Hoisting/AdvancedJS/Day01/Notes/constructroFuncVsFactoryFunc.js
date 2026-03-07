

// constructor function 
function Person(id, name) 
{

  this.Id = id;
  this.Name = name;
  this.Print = function (){return `{ ${this.Id} , ${this.Name} }`}

}

let p1 = new Person(10,"Ahmed")
let p2 = new Person(20,"Ali")
console.log(p1 instanceof Person); // true



// factory function 
function Person2(id, name) 
{
  return {
  Id : id,
  Name : name,
  Print : function (){return `{ ${this.Id} , ${this.Name} }`}
  }
  
}

let pp1 = Person2(1000,"Alyaa")
let pp2 = Person2(2000,"Alimooo")
console.log(p1 instanceof Person2); // false