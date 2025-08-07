let num1: number =20;
let num2: number = 15;
let num3: number;
num3 = num1 + num2;
console.log("cộng: ", num3);
num3 = num1 - num2;
console.log("trừ: ",num3);
num3 = num1 * num2;
console.log("nhân: ",num3);
num3 = num1 / num2;
console.log("chia: ",num3);

let num4: string = "10";
let num5: boolean = true;
let result = num4 + num5;
//khi cộng 1 chuỗi với một kiểu khác trình biên dịch
//sẽ ép kiểu tự động sang chuỗi
//khi cộng num4 + num5 thì typescript chuyển true thành chuỗi "true";
console.log("num4 + num5 = ",result);

