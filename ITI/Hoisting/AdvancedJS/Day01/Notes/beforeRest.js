
function sum(){
  return [].slice.call(arguments).reduce(function (total,num) {
    return total + num
  })
}
console.log( sum(1,2,30));

/*

Inside every normal function (not arrow functions), JavaScript provides a special object called arguments.
It contains all parameters passed to the function.

*** arguments is array-like, but not a real array.
it does NOT have array methods like: map,reduce, filter

Because arguments is not a real array, we convert it into one.
==> [].slice.call(arguments)     
We force slice to run on arguments.


reduce : reduce multiple values into a single one
*/