function fruntChar(word: string): boolean{
    let chars: string[] = [];
    for (let i = 0; i < word.length; i++){
        let char= word[i];
        if (chars.includes(char)) {
            return false;
        }
        chars.push(char);
    }
    return true;
}
function findWord(sen: string): string{
    let words: string[] = sen.split(" ");
    let longWord: string = "";
    for (let word of words) {
        if (!fruntChar(word) && word.length > longWord.length) {
            longWord = word;           
        }
    }
    return longWord;
}
let input = "hello world apple banana orange pumpkin cucumber";
let result = findWord(input);
console.log(result);
