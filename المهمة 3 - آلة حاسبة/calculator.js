let display = document.getElementById("display");

function press(value) {
    if (display.value === "0") {
        display.value = value;
    } else {
        display.value = display.value + value;
    }
}

function clearScreen() {
    display.value = "0";
}

function deleteOne() {
    if (display.value.length <= 1) {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "خطأ";
    }
}

document.addEventListener("keydown", function (e) {
    if ((e.key >= "0" && e.key <= "9") || e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/" || e.key === ".") {
        press(e.key);
    } else if (e.key === "Enter" || e.key === "=") {
        calculate();
    } else if (e.key === "Escape") {
        clearScreen();
    } else if (e.key === "Backspace") {
        deleteOne();
    }
});
