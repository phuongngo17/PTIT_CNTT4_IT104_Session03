function parseInfor(value: string): number | null{
    let num = Number(value);
    return isNaN(num) ? null : num;
}
function add(a: number, b: number): number{
    return a + b;
}
function sutract(a: number, b: number): number{
    return a - b;
}
function multiply(a: number, b: number): number{
    return a * b;
}
function divide(a: number, b: number): number |null{
    if (b === 0) {
        return null;
    }
    return a / b;
}
function power(base: number, exponent: number): number{
    return Math.pow(base, exponent);
}
function sqrt(base: number, root: number): number | null{
    if (root === 0) {
        return null;
    }
    return Math.pow(base, 1 / root);
}
function factorial(n: number): number | null{
    if (n < 0 || !Number.isInteger(n)) {
        return null;
    }
    if (n === 0) {
        return 1;
    }
    let result = factorial(n - 1);
    return result === null ? null : n * result;
}
function handleOperation(operator: string): void{
    let input1 = (document.getElementById("input1") as HTMLInputElement).value;
    let input2 = (document.getElementById("input2") as HTMLInputElement).value;
    let resultEL = document.getElementById("result");

    let num1 = parseInfor(input1);
    let num2 = parseInfor(input2);
    let result: number | null = null;
    let error = "";

    switch (operator) {
        case "add":
            if (num1 !== null && num2 !== null) {
                result = add(num1, num2);
            } else {
                error = "nhập số hợp lệ"
            }
            break;
        case "subtract":
            if (num1 !== null && num2 !== null) {
                result = sutract(num1, num2);
            } else {
                error = "nhập số hợp lệ";
            }
            break;
        case "multiply":
            if (num1 !== null && num2 !== null) {
                result = multiply(num1, num2);
            } else {
                error = "nhập số hợp lệ";
            }
            break;
        case "divide":
            if (num1 !== null && num2 !== null) {
                result = divide(num1, num2);
            } else {
                error = "nhập số hợp lệ";
            }
            break;
        case "power":
            if (num1 !== null && num2 !== null) {
                result = power(num1, num2);
            } else {
                error = "nhập số hợp lệ";
            }
            break;
        case "sqrt":
            if (num1 !== null && num2 !== null) {
                result = sqrt(num1, num2);
            } else {
                error = "nhập số hợp lệ";
            }
            if (result === null) {
                error = "k thể căn với số mũ 0";
            }
            break;
        case "factorial":
            if (num1 !== null ) {
                result = factorial(num1);
            } else {
                error = "nhập số nguyên k âm ở ô số 1";
            }
            if (result === null) {
                error = "số k phải là số nguyên k âm";
            }
            break;
        default:
            error = "phép toán k hợp lệ"
    }
    resultEL!.innerHTML = error ? `${error}` : `kết quả: ${result}`;
}