function arrayMax(a: number[]): number {
    //console.log(a);
    let max: number = 0;
    for (let k = 0; k <= a.length - 1; k++) {
        max = a[k];
        for (let i = k + 1; i <= a.length - 1; i++) {
            if (a[i] > max) {
                max = a[i];
            }
        }
        console.log(max);
        break;
    }
    return max;
};

function arrayMin(a: number[]): number {
    //console.log(a);
    let min: number = 0;
    for (let k = 0; k <= a.length - 1; k++) {
        min = a[k];
        for (let i = k + 1; i <= a.length - 1; i++) {
            if (a[i] < min) {
                min = a[i];
            }
        }
        console.log(min);
        break;
    }
    return min;
};

arrayMax([7, 1, 5, 3, 6, 4]);
arrayMin([7, 1, 5, 3, 6, 4]);

