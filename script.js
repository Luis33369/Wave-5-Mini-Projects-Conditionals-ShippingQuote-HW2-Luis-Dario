/*
Mini Project — Shipping Quote 

Goal
  Use if/else chains, combined conditions, and a ternary to compute a simple shipping quote with a breakdown.

Exact element ids required
  weightInput, distanceInput, isMemberInput, quoteBtn, output

STEP 1 — Selection
  Select elements by id and store them with the exact names above.



STEP 2 — Base numbers
  baseFee equals 5
  perKg equals 1.2

STEP 3 — Validation
  If weight is not greater than 0 or distance is not greater than 0, show Enter valid values and stop.

STEP 4 — Distance surcharge
  Create a variable named surcharge.
  When distance is greater than 1000, surcharge equals 15.
  Otherwise when distance is greater than 500, surcharge equals 7.
  Otherwise surcharge equals 0.

STEP 5 — Oversize fee
  Create a variable named oversize that equals 10 when weight is greater than 20, otherwise 0.

STEP 6 — Member discount
  Use a variable named discountRate that equals 0.10 when isMemberInput is checked, otherwise 0.
  Compute preDiscount as baseFee plus weight multiplied by perKg plus surcharge plus oversize.
  discountAmount equals preDiscount multiplied by discountRate.
  total equals preDiscount minus discountAmount.

STEP 7 — Output
  Build exactly these lines and show them in the output area:
    Shipping Quote
    Base: $<baseFee to two decimals>
    Weight: $<weight * perKg to two decimals>
    Surcharge: $<surcharge to two decimals>
    Oversize: $<oversize to two decimals>
    Discount: -$<discountAmount to two decimals>
    Total: $<total to two decimals>

STEP 8 — Wiring
  When quoteBtn is clicked, compute and show the quote.
*/


//Step 1
const weightInput = document.getElementById('weightInput');
const distanceInput = document.getElementById('distanceInput');
const isMemberInput = document.getElementById('isMemberInput');
const quoteBtn = document.getElementById('quoteBtn');
const output = document.getElementById('output');


//Step 8
//On the last step its either put everything into the function to being apply once click the button of just redo everything with function and at the end add everything
quoteBtn.addEventListener('click', () => {
  //Step 2
  const baseFee = 5;
  const perKg = 1.2;

  //Step 3
  const weight = Number(weightInput.value);
  const distance = Number(distanceInput.value);

  if (weight < 0 || distance < 0) {
    output.textContent = 'Enter valid Values.'
    
  }  

  //Step 4
  const surcharge = 
    distance > 1000 ? 15:
    distance > 500 ? 7: 0; //using ternary ': 0 ' this means the else statement

  //Step 5
  const oversize = weight > 20 ? 10 : 0; //Translation when the weight is greater than  20 oversize is equals to 10 otherwise 0

  //Step 6
  const discountRate = isMemberInput.checked ? 0.10: 0;
  const preDiscount = baseFee + (weight * perKg) + surcharge + oversize;
  const discountAmount = preDiscount * discountRate;
  const total = preDiscount - discountAmount;

  //Step 7
  output.innerHTML = `
      Shipping Quote: 
      Base: $${parseFloat(baseFee).toFixed(2)};
      Weight: $${parseFloat(weight*perKg).toFixed(2)}
      Surcharge: $${parseFloat(surcharge).toFixed(2)}
      Oversize: $${parseFloat(oversize).toFixed(2)}
      Discount: $${parseFloat(discountAmount).toFixed(2)}
      Total: $${parseFloat(total).toFixed(2)}
  ` 

});








