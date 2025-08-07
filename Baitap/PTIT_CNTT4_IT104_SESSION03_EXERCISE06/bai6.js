"use strict";
let num1 = 20;
let num2 = 15;
let num3;
num3 = num1 + num2;
console.log("cộng: ", num3);
num3 = num1 - num2;
console.log("trừ: ", num3);
num3 = num1 * num2;
console.log("nhân: ", num3);
num3 = num1 / num2;
console.log("chia: ", num3);
let num4 = "10";
let num5 = true;
let result = num4 + num5;
//khi cộng 1 chuỗi với một kiểu khác trình biên dịch
//sẽ ép kiểu tự động sang chuỗi
//khi cộng num4 + num5 thì typescript chuyển true thành chuỗi "true";
console.log("num4 + num5 = ", result);
//# sourceMappingURL=bai6.js.map