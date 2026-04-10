function validateArgs(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError('Both arguments must be finite numbers');
  }
}

function add(a, b) {
  validateArgs(a, b);
  return a + b;
}

function subtract(a, b) {
  validateArgs(a, b);
  return a - b;
}

function multiply(a, b) {
  validateArgs(a, b);
  return a * b;
}

function divide(a, b) {
  validateArgs(a, b);
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
