
/*
  In JavaScript, Object.defineProperty() and Object.defineProperties() 
  are used to add or modify properties of an object with detailed control
  (like controlling whether they can be changed, deleted, or shown in loops).
*/

/* 
Object Properties Full Control : changable , deletable| redinable , appears in loops
*/

const user = {
  id: 10,
  name: "Ali"
};

// define multiple properties
Object.defineProperties(user, {

  // read-only property
  id: {
    writable: false,
    enumerable: true,
    configurable: false // deletable | redefined
  },

  // normal property
  name: {
    writable: true,
    enumerable: true,
    configurable: true
  },

  // hidden property
  salary: {
    value: 5000,
    writable: true,
    enumerable: false,
    configurable: true
  },

  // computed property (getter)
  info: {
    get() {
      return `${this.id} - ${this.name}`;
    },
    enumerable: true,
  },

  // setter example
  updateName: {
    set(value) {
      this.name = value.toUpperCase();
    }
  }

});


// console.log(user.id);
// console.log(user.name);

// user.id = 50; //writable: false
// console.log(user.id);

// user.updateName = "mohammed";
// console.log(user.name);

// console.log(user.info);


//  console.log(user.salary);
// user.salary = 5555
//  console.log(user.salary);


// for (let key in user) {
//   console.log(key);
// }


// console.log(user);