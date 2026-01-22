let currentInput = '';
let operationString = '';
let result = null;
let memory = null;

// AFFICHAGE

function updateDisplay(value) {
  document.getElementById('display').value = value || '0';
}

function updateExpression() {
  updateDisplay(operationString + currentInput);
}


// SAISIE

function appendNumber(num) {
  currentInput += num;
  updateExpression();
}

function setOperation(operation) {
  if (currentInput === '' && result !== null) {
    currentInput = result.toString();
  }
  if (currentInput === '') return;

  operationString += currentInput + getOperatorSymbol(operation);
  currentInput = '';
  updateExpression();
}

function getOperatorSymbol(operation) {
  switch (operation) {
    case 'add': return '+';
    case 'subtract': return '-';
    case 'multiply': return '*';
    case 'divide': return '/';
    default: return '';
  }
}


// CALCUL

function appendEqual() {
  if (currentInput !== '') {
    operationString += currentInput;
  }

  if (operationString === '') return;

  try {
    result = eval(operationString);
    currentInput = result.toString();
    operationString = '';
    updateDisplay(currentInput);
  } catch {
    updateDisplay('Error');
    clearDisplay();
  }
}


// MÉMOIRE

function storeMemory() {
  if (currentInput !== '') {
    memory = parseFloat(currentInput);
  } else if (result !== null) {
    memory = result;
  }
}

function recallMemory() {
  if (memory !== null) {
    currentInput = memory.toString();
    updateExpression();
  }
}


// CONVERSIONS

function getActiveValue() {
  if (currentInput !== '') {
    return parseFloat(currentInput);
  } else if (result !== null) {
    return result;
  }
  return null;
}

function convertToBinary() {
  const value = getActiveValue();
  if (value !== null) {
    currentInput = parseInt(value, 10).toString(2);
    operationString = '';
    updateDisplay(currentInput);
  }
}

function convertToHex() {
  const value = getActiveValue();
  if (value !== null) {
    currentInput = parseInt(value, 10).toString(16).toUpperCase();
    operationString = '';
    updateDisplay(currentInput);
  }
}

function convertToCelsius() {
  const value = getActiveValue();
  if (value !== null) {
    const celsius = ((parseFloat(value) - 32) * 5 / 9).toFixed(2); // F -> C
    currentInput = celsius.toString();
    operationString = '';
    updateDisplay(currentInput);
  }
}

function convertToFahrenheit() {
  const value = getActiveValue();
  if (value !== null) {
    const fahrenheit = ((parseFloat(value) * 9 / 5) + 32).toFixed(2); // C -> F
    currentInput = fahrenheit.toString();
    operationString = '';
    updateDisplay(currentInput);
  }
}

// SIGNE

function changeSign() {
  const value = getActiveValue();
  if (value !== null) {
    currentInput = (parseFloat(value) * -1).toString();
    operationString = '';
    updateDisplay(currentInput);
  }
}


// ÉDITION

function deleteLast() {
  if (currentInput !== '') {
    currentInput = currentInput.slice(0, -1);
    updateExpression();
  }
}

function clearDisplay() {
  currentInput = '';
  operationString = '';
  result = null;
  updateDisplay('0');
}

function clearAll() {
  clearDisplay();
  memory = null;
}


// CLAVIER

document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key)) appendNumber(key);

  if (key === '.') {
    if (!currentInput.includes('.')) appendNumber('.');
  }

  if (key === '+') setOperation('add');
  if (key === '-') setOperation('subtract');
  if (key === '*') setOperation('multiply');
  if (key === '/') setOperation('divide');

  if (key === '=' || key === 'Enter') {
    e.preventDefault();
    appendEqual();
  }

  if (key === 'Backspace') deleteLast();
  if (key === 'Escape') clearDisplay();
});