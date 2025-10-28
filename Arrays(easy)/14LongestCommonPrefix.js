//Write a function to find the longest common prefix string amongst an array of strings.

//If there is no common prefix, return an empty string 

function longestCommonPrefix(str){
    if (!str || str.length === 0) return "";

    let prefix="";
    for(let i=0;i<str[0].length;i++){
        let char=str[0][i];
        for(let k=1;k<str.length;k++){
            if(str[k][i]!==char){
                return prefix;
            }
        }
        prefix+=char;
    }
    return prefix;
}
const arr = ["milena", "milka", "milesh"];
const res = longestCommonPrefix(arr);
console.log(res);