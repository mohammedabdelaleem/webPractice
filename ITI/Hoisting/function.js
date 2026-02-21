// hoisting Section :
/*

var myFun = function (){
  return "Hello";
}; 
,
var myFun2;
,
var zz;
,


*/


// function Statement  
// console.log(`function Statement before declaration : ${myFun()}` ); // hello

// function myFun(){ // function Statement Is Totally Hoisted
//   return "Hello";
// }

// console.log(`function Statement After declaration : ${myFun()}` ); // hello




// function expression : only name is hoisted 

//  console.log(`function expression before declaration : ${myFun2()}` ); // myFun2 is not a function [[ and anything after this line will not work ]] 
// console.log(33);

// zz(); //zz is not a function
// var zz = 3;


// var myFun2 = function (){
//   return "Hello2";
// }; 

//  console.log(`function expression after declaration : ${myFun2()}` ); // myFun2 is not a function







