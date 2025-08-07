"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fruntChar(word) {
    let chars = [];
    for (let i = 0; i < word.length; i++) {
        let char = word[i];
        if (chars.includes(char)) {
            return false;
        }
        chars.push(char);
    }
    return true;
}
//# sourceMappingURL=bai10.js.map