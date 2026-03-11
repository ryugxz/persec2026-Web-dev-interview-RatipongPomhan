const romanMap: [string, number][] = [
    ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
    ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
    ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]
];

function intToRoman(num: number): string {
    let result = '';
    let tempNum = num;
    for (const [symbol, value] of romanMap) {
        while (tempNum >= value) {
            result += symbol;
            tempNum -= value;
        }
    }
    return result;
}

function romanToInt(s: string): number {
    const map: { [key: string]: number } = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const currChar = s[i];
        if (currChar === undefined) {
            throw new Error('Invalid Roman numeral string');
        }
        const nextChar = s[i + 1];
        const curr = map[currChar];
        const next = nextChar !== undefined ? map[nextChar] : undefined;

        if (curr === undefined) {
            throw new Error(`Invalid Roman numeral character: ${currChar}`);
        }
        if (next !== undefined && next > curr) {
            total += (next - curr);
            i++;
        } else {
            total += curr;
        }
    }
    return total;
}

// Test Case for intToRoman
console.log(intToRoman(1989)); // MCMLXXXIX
console.log(intToRoman(2000)); // MM
console.log(intToRoman(68)); // LXVIII
console.log(intToRoman(109)); // CIX


// Test Case for romanToInt
console.log(romanToInt("MCMLXXXIX")); // 1989
console.log(romanToInt("MM")); // 2000
console.log(romanToInt("LXVIII")); // 68
console.log(romanToInt("CIX")); // 109



// To run the code, use the following command in your terminal:
// npx ts-node task4.ts



//Example results for the test cases:
// 1989 => MCMLXXXIX
// 2000 => MM
// 68 => LXVIII
// 109 => CIX