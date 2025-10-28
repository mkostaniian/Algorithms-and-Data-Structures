function triangleType(num){
    const [a, b, c] = num;

    if(a + b <= c || a + c <= b || b + c <= a){
        return "error"; 
    }
   
    if(a === b && b === c){
        return "equilateral";
    } else if(a === b || b === c || a === c){
        return "isosceles";
    } else {
        return "scalene";
    }
}


console.log(triangleType([3, 3, 3])); // equilateral
console.log(triangleType([3, 3, 5])); // isosceles
console.log(triangleType([3, 4, 5])); // scalene
console.log(triangleType([1, 2, 3])); // error
