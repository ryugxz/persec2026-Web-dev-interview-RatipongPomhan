function isTask1(s: string): boolean {
    const stack: string[] = [];
    const map: { [key: string]: string } = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (const char of s) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else if (char === ')' || char === ']' || char === '}') {
            const last = stack.pop();
        if (!last || last !== map[char]) return false;
        }
    }
    return stack.length === 0;
}

// Test Cases
console.log(isTask1("()"));        // true
console.log(isTask1("([]]"));      // false
console.log(isTask1("([{}])"));    // true
console.log(isTask1(")"));         // false
console.log(isTask1("(]}])"));     // false
console.log(isTask1("([)]"));      // false
console.log(isTask1("{"));         // false


// To run the code, use the following command in your terminal:
// npx ts-node task1.ts


//Example results for the test cases:
// "()" => true
// "([]]" => false
// "([{}])" => true
// "([[{}]]]" => false
// ")" => false
// "(]}])" => false
// "([)]" => false
// "{" => false
