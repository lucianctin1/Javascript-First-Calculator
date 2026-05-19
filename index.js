let num1 = 8
let num2 = 2
let total = 0
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let sumElem_const = document.getElementById("sum-el").textContent
let sumElem = document.getElementById("sum-el")

// Create four functions: add(), subtract(), divide(), multiply()
function add(){
    sumElem.textContent = sumElem_const
    total = num1 + num2
    sumElem.textContent = sumElem.textContent + total
}
function substract(){
    sumElem.textContent = sumElem_const
    total = num1 - num2
    sumElem.textContent = sumElem.textContent + total
}
function divide(){
    sumElem.textContent = sumElem_const
    total = num1 / num2
    sumElem.textContent = sumElem.textContent + total
}
function multiply(){
    sumElem.textContent = sumElem_const
    total = num1 * num2
    sumElem.textContent = sumElem.textContent + total
}

// Call the correct function when the user clicks on one of the buttons
// Perform the given calculation using num1 and num2
// Render the result of the calculation in the paragraph with id="sum-el"

// E.g. if the user clicks on the "Plus" button, you should render
// "Sum: 10" (since 8 + 2 = 10) inside the paragraph with id="sum-el"
