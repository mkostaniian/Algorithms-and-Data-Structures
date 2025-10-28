function xorOperation(n, start) {
    let result = 0;
    
    for (let i = 0; i < n; i++) {
        const num = start + 2 * i;
        result ^= num;
    }
    
    return result;
}
console.log(xorOperation(5,0))
