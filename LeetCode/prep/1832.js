function checkIfPangram(sentence){
    let sum=new Set();
    for(let i=0;i<sentence.length;i++){
        sum.add(sentence[i]);
    }
        if(sum.size===26){
            return true;
        }else{
            return false;
        }
}

console.log(checkIfPangram("thequickbrownfoxjumpsoverthelazydog"));