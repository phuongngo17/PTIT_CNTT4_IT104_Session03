function removeInfor(input: string): string{
    let result = "";
    for (let i = 0; i < input.length; i++){
        const current= input[i];
        if (current &&!result.includes(current)) {
            result += current;
        }
    }
    return result;
}
console.log(removeInfor("banana"));
console.log(removeInfor("hello world"));

