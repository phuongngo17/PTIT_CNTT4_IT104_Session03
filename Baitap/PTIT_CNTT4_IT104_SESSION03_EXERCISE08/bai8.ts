function parseInfor(value: string | number): number | null{
    let result = typeof value === "string" ? Number(value) : value;
    return isNaN(result) ? null : result;
}
function add(a: string | number, b: string | number): string | number{
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null) return "dữ liệu không hợp lệ";
    return numA + numB;
}
function subtract(a: string | number, b: string | number): string | number{
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null) return "dữ liệu k hợp lệ";
    return numA - numB;
}
function multiply(a: string | number, b: string | number): string | number {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null) return "dữ liệu k hợp lệ";
    return numA * numB;
}
function divide(a: string | number, b: string | number): string | number {
    let numA = parseInfor(a);
    let numB = parseInfor(b);
    if (numA === null || numB === null) return "dữ liệu k hợp lệ";
    return numA - numB;
}
console.log(add("15","10"));
console.log(subtract(20,"10"));
console.log(multiply("5","abc"));
console.log(divide("14","0"));
