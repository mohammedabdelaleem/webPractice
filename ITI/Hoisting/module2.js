
// we have only one export default member [sum] so we can call it any alias name like [def]

import def,{Person,names} from './module1.js'

names.forEach((name,i) => {
  console.log(`{ index: ${i} , name: ${name}`)
});

let p = new Person(5,"ff");
console.log(p)

console.log(def(10,20))