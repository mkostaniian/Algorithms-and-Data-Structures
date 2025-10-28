function sumOf(num, target) {
    for (let i = 0; i < num.length; i++) {
        for (let k = i + 1; k < num.length; k++) {
            if (num[i] + num[k] === target) {
                return [i, k];
            }
        }
    }
    return [];
}

const num = [11, 7, 2, 15];
const target = 9;
const res = sumOf(num, target);
console.log(res);