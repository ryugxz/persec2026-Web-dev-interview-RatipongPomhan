function isTask2(arr: string[]): string[] {
    return [...arr].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

// Test Cases
console.log(isTask2(["TH19", "SG20", "TH2"])); 

console.log(isTask2(["TH10", "TH3Netflix", "TH1", "TH7"])); 

console.log(isTask2(["TH5", "TH3Netflix", "TH9", "TH7"])); 



// To run the code, use the following command in your terminal:
// npx ts-node task2.ts 


//Example results for the test cases:
// ["SG20", "TH2", "TH19"]
// ["TH1", "TH3Netflix", "TH7", "TH10"]
