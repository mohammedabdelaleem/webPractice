// Notes 
// ajax ==> async request  , you call web api and get json data then you inject this data inside your page [no refresh]
// the normal behaviour for call server is you request the server and server respond by html-css-js files [refresh]


const alertBtn = document.getElementById("alert")

alertBtn.addEventListener("click", (eo) => {
  eo.preventDefault();

  let strNum1 = `554`
let strNum2 = `111`
let result = parseInt(strNum1) + parseInt(strNum2)


  alert("Hello From Javascript: \t" + result);

})


































