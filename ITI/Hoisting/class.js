

class Person {
  // private fields : defines inside class scope using #
  #id = 1;
  #name = "default";
  #age;

  constructor(_id, _name, _age) {
    // * public fileds defines inside ctor.
    // this.Id = _id;
    // this.Name= _name;


    // this.#id = _id;
    // this.#name = _name;

    // i will use accessors 
    this.Id= _id
    this.Name=_name

  }

  Print() {
    return (`{ ${this.#id} , ${this.#name} }`);
  }

  /// accessors  ==> setters and getters 
  // setId(id) {
  //   if (id > 0) this.#id = id;
  // }
  // getId() {
  //   return this.#id;
  // }

  // setName(name) {
  //   console.log(name.trim().length) 
  //   if (name.trim().length >= 3) this.#name = name.trim();
  // }
  // getName() {
  //   return this.#name;
  // }


  /// properties ::=> using accessors set and get

set Id(id)
{
  if (id > 0) this.#id = id;
}

get Id()
{
  return this.#id;
}


set Name(name)
{
  if (name.trim().length >= 3) this.#name = name.trim();
}

get Name()
{
  return this.#name;
}

toString(){ // case sensitive , when we need object for string operations like concatination ==> console.log(`welcome ${p}` )
  return this.Print()
}

valueOf(){ // when we need object for numbers operations ==> console.log(p+p2
  return this.#id;
}

// static method
static getIdentity(){
  console.log("Hello From static method")
};





} // end of class declaration

   const p = new Person(10, "ali hassan");
const p2 = new Person(15, "nader alfy");
//  const p = new Person(-10, "   cc  ");
//  const p = new Person(-10, "   acc  ");

// console.log(p1.#name)
// console.log(p.Print())


// write person object on document 
// we must override on toString()
// Because when JavaScript tries to print an object as a string, it automatically converts it using: toString()
//The default toString() for objects returns: "[object Object]"

//document.write(p) 
// document.body.innerHTML = p;   // {10, "ali hassan"}
// document.body.innerHTML += p;   // will add the returned value from valueOf


console.log(p+p2) // 
console.log(`welcome ${p}` )