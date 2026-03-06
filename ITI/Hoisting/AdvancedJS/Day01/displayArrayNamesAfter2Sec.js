// خلي بالك ليغفلونا 
// undefined problem


// with var : function Scope
// Loop finished
// i = 4
// setTimeout callbacks run later
// they all read the same i
// callback1 -> i = 4
// callback2 -> i = 4
// callback3 -> i = 4
// callback4 -> i = 4
// There is only ONE i in the whole function.

let names = ["Ahmed", "Ali", "Hossam"]

const displayNames0 = () => {

    for(var i=0; i<names.length ; i++){
    setTimeout(() => {
      console.log(`{ ${i} - ${names[i]} }`);
    }, 3000);

  }
}
// displayNames0() // (4 times) { 4 - undefined }



const displayNames1 = () => {
  // let is excellent
  for(var i=0; i<names.length ; i++){

  (function (index) {
    setTimeout(() => {
      console.log(`{ ${index} - ${names[index]} }`);
    }, 3000);
  }
  )(i) // go with the current i

}
}

displayNames1() // { 4 - undefined } ==> 4 times 



//with let : block scope
// iteration1 -> i=0
// iteration2 -> i=1
// iteration3 -> i=2
// iteration4 -> i=3
// Each callback keeps its own value.


const displayNames2 = () => {

  // let is excellent
    for(let i=0; i<names.length ; i++){ //Each loop iteration creates a new block scope., new variable per block
    setTimeout(() => {
      console.log(`{ ${i} - ${names[i]} }`);
    }, 3000);

  }
}

// displayNames2() // { 4 - undefined } ==> 4 times 















































