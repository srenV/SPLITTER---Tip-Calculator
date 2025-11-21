//constants
const tipBtn = document.querySelectorAll('.tipSelectBtn')
const inputBill = document.getElementById('input')
const inputOfPeople = document.getElementById('numOfPeople')
const reset = document.querySelector('.reset')
const customTipInput = document.getElementById('customBtn')

const tipAmountPerson = document.querySelector('#upper')
const totalAmountPerson = document.querySelector('#lower')
const zeroUp = document.getElementById('zeroError1')
const zeroLow = document.getElementById('zeroError2')


//variables
let bill = 0
let tip = 0
let numOfPeople = 0



//input handling
inputBill.addEventListener('input', () => {
    bill = parseFloat(inputBill.value) || 0
})

inputOfPeople.addEventListener('input', () => {
    numOfPeople = parseFloat(inputOfPeople.value) || 0
})

customTipInput.addEventListener('input', () => {
    tip = parseFloat(customTipInput.value) / 100 || 0
    calculate()
})

//button handling
reset.addEventListener('click', () => {
    resetAll()
})

tipBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        tip = parseFloat(btn.value) / 100
            calculate()
        
    })
})



//functions

function resetAll() {
    inputBill.value = ''
    inputOfPeople.value = ''
    customTipInput.value = ''

    bill = 0
    tip = 0
    numOfPeople = 0
    customTip = 0

    tipAmountPerson.innerHTML = "$0.00"
    totalAmountPerson.innerHTML = '$0.00'
}

function calculate() {
    if (numOfPeople === 0) {
        tipAmountPerson.innerHTML = "$0.00"
        totalAmountPerson.innerHTML = "$0.00"
        zeroLow.style.display = 'unset'
        inputOfPeople.style.border = '2px solid orange'
        return
    }else{
        inputOfPeople.style.border = '2px solid green'
        zeroLow.style.display = 'none'
    }

    const tipPerPerson = (bill * tip) / numOfPeople
    const totalPerPerson = (bill / numOfPeople) + tipPerPerson

    tipAmountPerson.innerHTML = "$" + tipPerPerson.toFixed(2)
    totalAmountPerson.innerHTML = "$" + totalPerPerson.toFixed(2)
}