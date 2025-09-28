function add(a, b) {
    return a + b;
  }
  function subtract(a, b) {
    return a - b;
  }
  function multiply(a, b) {
    return a * b;
  }
  function divide(a, b) {
    if (b === 0) return "Wrong! Division by zero.";
    return a / b;
  }
  
  // 操作函数
  function operate(operator, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
  
    switch (operator) {
      case "+": return add(a, b);
      case "-": return subtract(a, b);
      case "*": return multiply(a, b);
      case "/": return divide(a, b);
      default: return null;
    }
  }

  
const display = document.getElementById("display");
let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

function updateDisplay(num) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = num;
    shouldResetDisplay = false;
  } else {
    display.textContent += num;
  }
}

function clearDisplay() {
  display.textContent = "0";
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
}

function handleOperator(op) {
  if (currentOperator !== null && !shouldResetDisplay) {
    secondNumber = display.textContent;
    let result = operate(currentOperator, firstNumber, secondNumber);
    display.textContent = Math.round(result * 1000) / 1000; // 取 3 位小数
    firstNumber = display.textContent;
  } else {
    firstNumber = display.textContent;
  }
  currentOperator = op;
  shouldResetDisplay = true;
}

document.querySelectorAll(".digit").forEach(btn =>
  btn.addEventListener("click", () => updateDisplay(btn.textContent))
);

document.querySelectorAll(".operator").forEach(btn =>
  btn.addEventListener("click", () => handleOperator(btn.textContent))
);

document.getElementById("equals").addEventListener("click", () => {
  if (currentOperator === null) return;
  secondNumber = display.textContent;
  let result = operate(currentOperator, firstNumber, secondNumber);
  display.textContent = Math.round(result * 1000) / 1000;
  firstNumber = display.textContent;
  currentOperator = null;
});

document.getElementById("clear").addEventListener("click", clearDisplay);

document.getElementById("decimal").addEventListener("click", () => {
  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
});

document.getElementById("backspace").addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1) || "0";
});
