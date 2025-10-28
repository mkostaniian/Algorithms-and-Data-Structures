function findWordsContaining(str,a){
    const res=[];
    for(let i=0;i<str.length;i++){
        for(let j=0;j<str[i].length;j++){
            if(str[i][j]===a){
                res.push(i);
                break;
            }
        }
    }
    return res;
}
console.log(findWordsContaining(["leet", "code"], "e"));