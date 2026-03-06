// we need closure
const increaseCounterV1 = () => {
  let counter = 0;

  // closure
  return function () {
    return ++counter;
  };
};

// create multiple counters V1
let ctr1 = increaseCounterV1();
let ctr2 = increaseCounterV1();

/////////////////////////////////////////////////////////////////////////////////

// unique counter

const increaseCounterV2 = (function () {
  let counter = 0;

  return () => ++counter;
})();

/////////////////////////////////////////////////////////////////////////////////////////////

// return object consists of a multiple functions

function complexCounter() {
  let ctr = 0;

  return {
    increaseCounter: () => ++ctr,
    decreaseCounter: function () {
      return (ctr = ctr === 0 ? ctr : --ctr);
    },
    changeCounter: function (c) {
      console.log(typeof c);
      console.log(typeof ctr);
      if (c >= 0) ctr = c;

      return ctr;
    },
    value: () => ctr,
    resetCounter: () => (ctr = 0),
  };
}

var ccounter = complexCounter();
// ccounter.changeCounter(100)
//////////////////////////////////////////////////////////////////////////////////////

window.addEventListener("load", function () {
  for (var i = 1; i < 10; i++) {
    // we can solve it directly using let
    let createdBtn = this.document.createElement("input");
    createdBtn.setAttribute("type", "button");
    createdBtn.setAttribute("value", `button ${i}`);

    createdBtn.onclick = (function (ii) {
      return function () {
        alert(`Welcome From Button ${ii}`);
      };
    })(i);

    this.document.body.appendChild(createdBtn);
  }
});
