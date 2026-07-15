const currentOperandElement = document.getElementById("currentOperand");
const previousOperandElement = document.getElementById("previousOperand");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");
const equalsButton = document.getElementById("equals");
const percentageButton = document.getElementById("percentage");
const negateButton = document.getElementById("negate");

let currentOperand = "0";
let previousOperand = "";
let currentOperator = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    if (currentOperator != null && previousOperand !== "") {
        previousOperandElement.textContent = `${previousOperand} ${currentOperator}`;
    } else {
        previousOperandElement.textContent = "";
    }
}

function resetCalculator() {
    currentOperand = "0";
    previousOperand = "";
    currentOperator = null;
    shouldResetScreen = false;
    updateDisplay();
}

function appendNumber(number) {
    if (currentOperand === "0" || shouldResetScreen) {
        currentOperand = number;
        shouldResetScreen = false;
    } else {
        currentOperand += number;
    }
}

function appendDecimal() {
    if (shouldResetScreen) {
        currentOperand = "0.";
        shouldResetScreen = false;
        return;
    }
    if (!currentOperand.includes(".")) {
        currentOperand += ".";
    }
}

function chooseOperator(operator) {
    if (currentOperand === "") return;
    if (previousOperand !== "") {
        calculateResult();
    }
    currentOperator = operator;
    previousOperand = currentOperand;
    shouldResetScreen = true;
}

function calculateResult() {
    if (currentOperator == null || previousOperand === "" || currentOperand === "") return;

    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (Number.isNaN(prev) || Number.isNaN(current)) return;

    let result = 0;
    if (currentOperator === "+") {
        result = prev + current;
    } else if (currentOperator === "-") {
        result = prev - current;
    } else if (currentOperator === "*") {
        result = prev * current;
    } else if (currentOperator === "/") {
        if (current === 0) {
            currentOperand = "Cannot divide by zero";
            previousOperand = "";
            currentOperator = null;
            shouldResetScreen = true;
            updateDisplay();
            return;
        }
        result = prev / current;
    }

    currentOperand = String(parseFloat(result.toFixed(10)));
    currentOperator = null;
    previousOperand = "";
    shouldResetScreen = true;
    updateDisplay();
}

function deleteNumber() {
    if (shouldResetScreen) return;
    if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith("-"))) {
        currentOperand = "0";
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
}

function toggleNegate() {
    if (currentOperand === "0") return;
    if (currentOperand.startsWith("-")) {
        currentOperand = currentOperand.slice(1);
    } else {
        currentOperand = "-" + currentOperand;
    }
}

function applyPercent() {
    const value = parseFloat(currentOperand);
    if (Number.isNaN(value)) return;
    currentOperand = String(value / 100);
}

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (value === ".") {
            appendDecimal();
        } else {
            appendNumber(value);
        }
        updateDisplay();
    });
});

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
        updateDisplay();
    });
});

clearButton.addEventListener("click", resetCalculator);

deleteButton.addEventListener("click", () => {
    deleteNumber();
    updateDisplay();
});

equalsButton.addEventListener("click", calculateResult);

percentageButton.addEventListener("click", () => {
    applyPercent();
    updateDisplay();
});

negateButton.addEventListener("click", () => {
    toggleNegate();
    updateDisplay();
});

// Initialize display when page loads
updateDisplay();
