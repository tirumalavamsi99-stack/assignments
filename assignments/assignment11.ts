function diamondArrayprint(n: number) {
    //Upward pyramid
    for (let i = 1; i <= n; i++) {
        let row: string = "";
        for (let s = 1; s <= n - i; s++) {
            row = row + " ";

        }
        for (let j = 1; j <= i; j++) {
            row = row + " " + j;

        }
        console.log(row);
    }
    //Inverted Pyramid
    for (let k = n - 1; k >= 1; k--) {
        let row2: string = "";
        for (let p = 1; p <= n - k; p++) {
            row2 = row2 + " ";

        }
        for (let x = 1; x <= k; x++) {
            row2 = row2 + " " + x;

        }
        console.log(row2);
    }
}

diamondArrayprint(5);