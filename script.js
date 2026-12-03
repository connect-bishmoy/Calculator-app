const resultDisplay = document.getElementById('result');

// Add numbers/operators to the screen
function appendValue(value) {
    resultDisplay.value += value;
}

// Clear the whole screen
function clearDisplay() {
    resultDisplay.value = '';
}

// Delete the last character (like hitting backspace)
function deleteLast() {
    resultDisplay.value = resultDisplay.value.slice(0, -1);
}

// Calculate the math equation
function calculate() {
    try {
        // If the screen is empty, do nothing
        if (resultDisplay.value === '') return;
        
        // eval() runs the math equation (like "5+5") and gives the answer
        resultDisplay.value = eval(resultDisplay.value);
    } catch (error) {
        // If someone types "5++5", show Error instead of breaking
        resultDisplay.value = 'Error';
    }
}