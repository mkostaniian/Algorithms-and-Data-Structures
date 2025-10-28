function removeDuplicates(n) {
    if (!n || n.length === 0) return 0;
    
    let index = 1; 
    for (let i= 1; i< n.length; i++) {
        if (n[i] !== n[i-1]) {
            n[index] = n[i];
            index++;
        }
    }
    
    return index;
}

let num=[0,0,0,1,2,1,3,3,2];
let k=removeDuplicates(num);
console.log("k=",k);
console.log(num.slice(0,k));