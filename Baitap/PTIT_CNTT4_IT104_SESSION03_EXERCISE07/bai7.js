"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function removeInfor(input) {
    let result = "";
    for (let i = 0; i < input.length; i++) {
        const current = input[i];
        if (current && !result.includes(current)) {
            result += current;
        }
    }
    return result;
}
console.log(removeInfor("banana"));
console.log(removeInfor("hello world"));
//# sourceMappingURL=bai7.js.map