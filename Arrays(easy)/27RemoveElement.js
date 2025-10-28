function removeElement(num,val){
        if (!num || num.length === 0) return 0;
        
        let index= 0; 
        
        for (let i=0; i< num.length; i++) {
            if (num[i] !== val) {
                num[index] = num[i];
                index++;
            }
        }
        
        return index;
    
}
let n=[0,0,0,1,2,1,3,3,2];
let k=removeElement(n);
console.log("k=",k);
console.log(n.slice(0,k));