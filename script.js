const display = document.getElementById("display");

function append(value) {
    if (display.textContent === "0" || display.textContent === "Error") {
        display.textContent = value;
    } else {
        display.textContent += value;
    }
}

function appendFunction(func) {
    if (func === "sqrt") {
        append("Math.sqrt(");
    } else if (func === "log") {
        append("Math.log10(");
    } else if (func === "ln") {
        append("Math.log(");
    } else {
        append(`Math.${func}(`);
    }
}

function clearDisplay() {
    display.textContent = "0";
}

function backspace() {
    const txt = display.textContent;
    display.textContent = txt.length > 1 ? txt.slice(0, -1) : "0";
}

function calculate() {
    try {
        display.textContent = eval(display.textContent);
        display.classList.add("pulse");
        setTimeout(() => display.classList.remove("pulse"), 300);
    } catch {
        display.textContent = "Error";
    }
}
function clickAndRun(callback) {
    callback();
} document.addEventListener("keydown", (e) => {
    const key = e.key;
    if (!isNaN(key) || "+-*/().".includes(key)) {
        append(key);
    } else if (key === "Enter") {
        e.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        backspace();
    } else if (key.toLowerCase() === "c") {
        clearDisplay();
    }
});
