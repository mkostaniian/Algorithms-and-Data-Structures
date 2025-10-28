function countDigits(num){
    let arr=[];
    let count=0;
    let tmp=num;
    while(num>0){
        let digit = num % 10;
        arr.push(digit); 
        num = Math.floor(num / 10);
    }
    for(let i = 0; i <arr.length; i++){
        if(arr[i] !==0 && tmp % arr[i] === 0){
            count++;
        }
    }
    return count;
}

console.log(countDigits(54));
console.log(countDigits(121));