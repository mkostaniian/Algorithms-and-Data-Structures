function subtractProductAndSum(num) {
    let sum = 0;
    let prod = 1;

    while (num !== 0) {
        let tmp = num % 10;
        sum += tmp;
        prod *= tmp;
        num = Math.floor(num / 10);
    }

    return prod - sum;
}
console.log(subtractProductAndSum(234));