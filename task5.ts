function isTask5(num: number): number {
    return parseInt(num.toString().split('').sort((a, b) => parseInt(b) - parseInt(a)).join(''));
}

// Test Case
console.log(isTask5(3008)); // 8300
console.log(isTask5(1989)); // 9981
console.log(isTask5(2679)); // 9762
console.log(isTask5(9163)); // 9631


// To run the code, use the following command in your terminal:
// npx ts-node task5.ts


//Example results for the test cases:
// 3008 => 8300
// 1989 => 9981
// 2679 => 9762
// 9163 => 9631