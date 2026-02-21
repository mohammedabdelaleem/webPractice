


// var : Function Scope [the whole script ] 
// Not Block Scope

// console.log(x); /// undefined 
// if(true){
//   console.log(x);   // undefined 
//   var x = 10;
//   console.log(x); // 10 
// }
// console.log(x);// 10



// let : Block Scope {}
// //  console.log(x); /// not defined 
// if(true){
//   // console.log(x);   // Uncaught ReferenceError: Cannot access 'x' before initialization 
//   let x = 10;
//   // console.log(x); // 10 
// }
// console.log(x);// not defined 


// const : Block Scope + Can't Reassign





// let x = 10;
// console.log(x); // 10
// if(true){
//   // console.log(x); // error: can't access
//   let x = 1000;
//   console.log(x); // 1000
// }
// console.log(x); // 10




// var x = 10;
// console.log(x); // 10
// if(true){
//    console.log(window.x); // 10
//   let x = 1000;
//   console.log(x); // 1000
// }
// console.log(x); // 10
