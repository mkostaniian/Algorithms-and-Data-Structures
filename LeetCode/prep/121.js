function maxProfit(prices){
    let first=prices[0];
    let firstProf=0;
    for(let i=0;i<prices.length;i++){
        if(prices[i]<first){
            first=prices[i];
        }else{
            const prof=prices[i]-first;
            if(prof>firstProf){
                firstProf=prof;
            }
            
        }
    }
    return firstProf;
}
console.log(maxProfit([7,1,5,3,6,4])); 