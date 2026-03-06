
// this : implicit binding
// apply , call 
// bind   

function fun1() {
  console.log(this); // this is the caller 
}

// fun1() 
//  who is the callere
// window.fun1() // fun1() will be at global variables 

// var myObj = {
//   Id:1001,
//   Name:"Ali",
//   Print: function(){ return `{ ${this.Id} , ${this.Name} }` }
// }

// console.log(myObj.Print());

//////////////////////////////////////////////////////////////////////////////////////////////////////


// this explicit binding [  call , apply , bind]
// call and apply are the same with the 1st parameter "this"


var myObj1 = {
  Id:1001,
  Name:"Ali",
  Print: function(){ return `{ ${this.Id} , ${this.Name} }` }
}

var myObj2 = {
  Id:1002,
  Name:"Mohammed",
  // Print: function(){ return `{ ${this.Id} , ${this.Name} }` }
}

var myObj3 = {
  Id:1003,
  Name:"Karema",
}

// console.log(myObj1.Print.call(myObj3));


// call && Appy ==> calls The function 
// Bind ==> Returns Function

var ob2Print = myObj1.Print.bind(myObj2)
var ob3Print = myObj1.Print.bind(myObj3)


// ob2Print()























