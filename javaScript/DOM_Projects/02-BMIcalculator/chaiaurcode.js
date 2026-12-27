const btn = document.querySelector("button")
const height = document.querySelector("#height")
const weight = document.querySelector("#weight")
const rslt = document.querySelector("#results")
btn.addEventListener('click', (e)=>{ 
e.preventDefault();
// if you dont want to use js to prevent the result or refress use type button in html becouse html default used button as submit which trigers refress 
{/* <button type = "button">Calculate</button> */}
    
// Convert inputs to numbers right away
let ht = parseFloat(height.value);
let wt = parseFloat(weight.value);

// Check if inputs are valid positive numbers
if (isNaN(ht) || ht <= 0 || isNaN(wt) || wt <= 0) {
    rslt.innerHTML = "Please enter valid numbers!";
    return; // Stop the execution
}

let result = wt / ((ht / 100) * (ht / 100));
rslt.innerHTML = result.toFixed(2);
})