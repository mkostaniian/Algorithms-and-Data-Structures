function numberOfEmployeesWhoMetTarget(hours, target){
    let count=0;
    for(let i=0;i<hours.length;i++){
        if(hours[i]>=target){
            count++;
        }
    }
    return count;
}

const hours = [5, 8, 7, 3, 10];
const target = 7;
console.log(employeesMeetingTarget(hours, target)); 
