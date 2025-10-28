//Given a positive integer n, write a function that returns the 
// number of set bits in its binary representation (also known as the Hamming weight).

function hammingWeightShift(n) {
    let tmp = 0;
    
    while (n !== 0) {
        tmp += n & 1; 
        n >>>= 1; 
    }
    
    return tmp;
}

console.log(hammingWeightShift(11))