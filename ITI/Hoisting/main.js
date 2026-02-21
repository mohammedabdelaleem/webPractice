// hoisting section [script scope]: 
// var x; , var i;

// console.log(`value x before: ${x}`); // undefined
// console.log(`value x+10 before: ${x + 10}`); // NAN
// var x = 10;
// console.log(`value x After: ${x}`); // 10


/////////////////////////////////////////////////////////////////////////

// console.log(`value i before: ${i}`);

// for(var i=0; i<10;i++){
//   console.log(`value i inside loop: ${i}`);
// }

// console.log(`value i After: ${i}`);




/////////////////////////////////////////////////////////////////////////

// function Foo(){
// // hoisting [function scope] : var x; , 

// console.log(`value x before: ${x}`); // undefined
// var x = 1;
// console.log(`value x After: ${x}`); // 1

// }

// Foo();

// console.log(`value x outside function Scope: ${x}`); //x is not defined
