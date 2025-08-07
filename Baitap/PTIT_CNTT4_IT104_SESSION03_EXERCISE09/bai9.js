"use strict";
function parseInfor(value) {
    let num = Number(value);
    return isNaN(num) ? null : num;
}
function add(a, b) {
    return a + b;
}
function sutract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    if (root === 0) {
        return null;
    }
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return null;
    }
    if (n === 0) {
        return 1;
    }
    let result = factorial(n - 1);
    return result === null ? null : n * result;
}
function handleOperation(operator) {
    let input1 = document.getElementById("input1").value;
    let input2 = document.getElementById("input2").value;
    let resultEL = document.getElementById("result");
    let num1 = parseInfor(input1);
    let num2 = parseInfor(input2);
    let result = null;
    let error = "";
    switch (operator) {
        case "add":
            if (num1 !== null && num2 !== null) {
                result = add(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            break;
        case "subtract":
            if (num1 !== null && num2 !== null) {
                result = sutract(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            break;
        case "multiply":
            if (num1 !== null && num2 !== null) {
                result = multiply(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            break;
        case "divide":
            if (num1 !== null && num2 !== null) {
                result = divide(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            break;
        case "power":
            if (num1 !== null && num2 !== null) {
                result = power(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            break;
        case "sqrt":
            if (num1 !== null && num2 !== null) {
                result = sqrt(num1, num2);
            }
            else {
                error = "nhập số hợp lệ";
            }
            if (result === null) {
                error = "k thể căn với số mũ 0";
            }
            break;
        case "factorial":
            if (num1 !== null) {
                result = factorial(num1);
            }
            else {
                error = "nhập số nguyên k âm ở ô số 1";
            }
            if (result === null) {
                error = "số k phải là số nguyên k âm";
            }
            break;
        default:
            error = "phép toán k hợp lệ";
    }
    resultEL.innerHTML = error ? `${error}` : `kết quả: ${result}`;
}
//# sourceMappingURL=bai9.js.map