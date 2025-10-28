function lastStoneWeight(smt){
    while(smt.length>1){
        let max1=Math.max(...smt);
        smt.splice(smt.indexOf(max1),1);
        let max2=Math.max(...smt);
        smt.splice(smt.indexOf(max2),1);
        if(max1!==max2){
            smt.push(max1-max2);
        }
    }
    return smt[0] || 0;
}
console.log(lastStoneWeight([2,7,4,1,8,1])); 
console.log(lastStoneWeight([3,3]));         
console.log(lastStoneWeight([10]));  