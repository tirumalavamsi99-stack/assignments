function pyramidArrayprint(n: number) {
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
}
function invertPyramidArrayprint(n: number) {
    for (let i = n; i >= 1; i--) {
        let row: string = "";
        for (let s = 1; s <= n - i; s++) {
            row = row + " ";

        }
        for (let j = 1; j <= i; j++) {
            row = row + " " + j;

        }
        console.log(row);
    }
}
pyramidArrayprint(3);
invertPyramidArrayprint(3);