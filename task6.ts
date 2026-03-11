function isTask6(signature: number[], n: number): number[] {
    if (n === 0) return [];
    if (n <= signature.length) return signature.slice(0, n);
    
    const result = [...signature];
    while (result.length < n) {
        const nextVal = result.slice(-3).reduce((a, b) => a + b, 0);
        result.push(nextVal);
    }
    return result;
}

// Test Case
console.log(isTask6([1, 3, 5], 5));

// To run the code, use the following command in your terminal:
// npx ts-node task6.ts


//Example results for the test cases:
// [1, 3, 5, 9, 17]
// [2, 2, 2]
// [10, 10, 10, 30]