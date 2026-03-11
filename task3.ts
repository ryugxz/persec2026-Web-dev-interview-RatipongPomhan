function isTask3(search: string, items: string[], maxResult: number): string[] {
    const s = search.toLowerCase();
    return items
        .filter(item => item.toLowerCase().includes(s))
        .sort((a, b) => {
            const indexA = a.toLowerCase().indexOf(s);
            const indexB = b.toLowerCase().indexOf(s);
            return indexA - indexB;
        })
        .slice(0, maxResult);
}

// Test Case
console.log(isTask3("th", ["Mother", "Think", "Worthy", "Apple", "Android"], 2));
// ["Think", "Mother"]



// To run the code, use the following command in your terminal:
// npx ts-node task3.ts