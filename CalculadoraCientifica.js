let displayValue = '';

function clearDisplay() {
    displayValue = '';
    updateDisplay();
}

function appendChar(char) {
    if (displayValue === 'Error') displayValue = '';
    displayValue += char;
    updateDisplay();
}

function calculate() {
    if (displayValue === '') return;
    try {
        const expression = displayValue
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/\^/g, '**');
        const result = Function('"use strict"; return (' + expression + ')')();
        displayValue = Number.isFinite(result) ? String(result) : 'Error';
    } catch (error) {
        displayValue = 'Error';
    }
    updateDisplay();
}

function updateDisplay() {
    document.querySelector('.display').value = displayValue;
}
