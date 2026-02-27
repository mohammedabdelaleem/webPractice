
// we have multiple named export , but one and only one  export default member  

let fname = "Person 01"
export let names = ["Person 01","Person 02","Person 03","Person 04"]  // named export 

export class Person {
  #id = 1;
  #name = "default";

  constructor(id,name){
    this.Id= id;
    this.Name =name;
  }

  Print(){
    return `ID: ${this.#id} , Name: ${this.#name}`
  }

  set Id(id){
    if(id>0)
      this.#id = id;
  }

  get Id()
  {
    return this.#id
  }

  set Name(name)
  {
    if(name.trim().length >=3)
      this.#name = name;
  }

  get Name(){
    return this.#name
  }

}


export default function sum(x=10,y=10){
  return x+y 
}


function sub(x=10,y=10){
  return x-y 
}