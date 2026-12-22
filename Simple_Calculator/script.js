function getNumbers() {
    const a = document.getElementById("firstNumber").value;
    const b = document.getElementById("secondNumber").value;
    const output = document.getElementById("output");

    if (a === "" || b === "") {
        output.textContent = "Enter both numbers";
        return null;
    }

    return {
        num1: Number(a),
        num2: Number(b)
    };
}

function showResult(value) {
    document.getElementById("output").textContent = value;
}

function addNumbers() {
    const values = getNumbers();
    if (values) {
        showResult(values.num1 + values.num2);
    }
}

function subtractNumbers() {
    const values = getNumbers();
    if (values) {
        showResult(values.num1 - values.num2);
    }
}

function multiplyNumbers() {
    const values = getNumbers();
    if (values) {
        showResult(values.num1 * values.num2);
    }
}

function divideNumbers() {
    const values = getNumbers();
    if (values) {
        if (values.num2 === 0) {
            showResult("Cannot divide by 0");
        } else {
            const ans = values.num1 / values.num2;
            showResult(Number.isInteger(ans) ? ans : ans.toFixed(4));
        }
    }
}

function resetCalc() {
    document.getElementById("firstNumber").value = "";
    document.getElementById("secondNumber").value = "";
    document.getElementById("output").textContent = "0";
}
