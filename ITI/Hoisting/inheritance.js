
// Abstract class
class Person {
  // private field
  #id=1;
  #name="default-str";

  constructor(id,name) {
    if(new.target.name == "Person") throw Error("Abstract Class, Can't Take An Object From Person. Only Reference");

    this.Id = id;
    this.Name = name;
  }

  // properties
  set Id(id) {
    if (id > 0) this.#id = id;
  }

  get Id() {
    return this.#id;
  }

    set Name(name) {
    if (name.trim().length >= 3) this.#name = name.trim();
  }

  get Name() {
    return this.#name;
  }

  // instance methods
  Print(){
      return `Id: ${this.#id} , Name : ${this.#name}`
  }
}

class Student extends Person{
  #inkate=10;

  constructor(id,name,inkate)
  {
    super(id,name);
    this.#inkate = inkate
  }


  // properties
  set Inkate(inkate) {
    if (inkate >= 10) this.#inkate = id;
    else {
      console.log(`Can't Assign Less Than 10 inkate please replace your entered ${inkate} inkate`)
    }
  }

  get Inkate() {
    return this.#inkate;
  }

  Print(){  // case sensitive for overriding , else it will be ....shadow method.... it will not be the overridden method from parent , it will a method for this type only
    return `${super.Print()} , Inkate: ${this.inkate}`
  }
}



// let p1 = new Person(1,"Ali")
//  let std1 = new Student(1,"Ali",11)

let p2 = new Student(1,"Ali",11)
console.log(p2)