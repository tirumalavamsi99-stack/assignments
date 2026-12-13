function starPatternPrint(n: number, a: string): void {
    for (let i = 1; i <= n; i++) {
        let row: string = "";
        for (let s = 1; s <= n - i; s++) {
            row = row + " ";
        }
        for (let j = 1; j <= i; j++) {
            row = row + a;
        }
        console.log(row);
    }
};

starPatternPrint(5, "*");
