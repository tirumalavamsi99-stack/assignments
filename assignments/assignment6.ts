function isPrimeNum(n: number): boolean {
    while (n > 0) {
        let i: number;
        let count: number = 0;
        for (i = 1; i <= n; i++) {
            if (n % i == 0) {
                count++;
            }
        }
        if (count == 2) {
            //console.log(`Prime number: ${count}`);
            return true;
        } else {
            //console.log(`NOT Prime number: ${count}`);
        }
        break;
    }
    return false;
};

console.log(isPrimeNum(7));
console.log(isPrimeNum(25));
console.log(isPrimeNum(1));
