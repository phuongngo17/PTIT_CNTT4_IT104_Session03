"use strict";
function parseInfor(value) {
    let result = typeof value === "string" ? Number(value) : value;
    return isNaN(result) ? null : result;
}
function addition(a, b) {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null)
        return "dữ liệu không hợp lệ";
    return numA + numB;
}
function subtraction(a, b) {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null)
        return "dữ liệu k hợp lệ";
    return numA - numB;
}
function multiplication(a, b) {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null)
        return "dữ liệu k hợp lệ";
    return numA * numB;
}
function division(a, b) {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null)
        return "dữ liệu k hợp lệ";
    return numA / numB;
}
console.log(addition("15", "10"));
console.log(subtraction(20, "10"));
console.log(multiplication("5", "abc"));
console.log(division("14", "0"));
//# sourceMappingURL=bai8.js.map