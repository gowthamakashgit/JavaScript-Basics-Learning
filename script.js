// Simple calculator logic

let num1 = 5;
let num2 = 15;
let operator ="*";

if(operator ==="+"){
    console.log(num1 + num2);
}
else if(operator ==="-"){
    console.log(num1 - num2);
}
else if(operator ==="*"){
    console.log(num1 * num2);
}
else if(operator ==="%"){
    console.log(num1 % num2);
}
else if(operator ==="/"){
    if(num2 !== 0){
    console.log(num1 / num2);
}
else{
    console.log("num2 cannot be zero");
}
}
else{
    console.log("Invalid Operator!!");   
}


// Task
// Create a variable 'Marks' to store student marks (0-100).
let marks = 95;
// Add bonus mark using an assignment operator(+=).
const bonus = 10;
marks += bonus;
if(marks > 100){
    marks = 100;
}

// Determine the grade using if-else;
let grade;
if(marks >= 90){    //90-100 ---- Grade A 

    grade ="A";
}
else if(marks >= 70){ //70-89----Grade B 

    grade ="B";
}
else if(marks >=50){ // 50-69----Grade C

    grade ="C";
}
else{               // Below 50----Grade F

    grade ="F";
}
console.log("Grade",grade);

//  Determine Pass/Fail using ternary operator
const result = marks >= 50 ? "Pass" : "Fail";


// Give remarks based on grade using switch statement
let remark;
switch (grade){
  case "A":
    remark = "Excellent!";
    break;
  case "B":
    remark = "Good";
    break;
  case "C":
    remark = "Average";
    break;
  case "F":
    remark = "Needs Improvement";
    break;
    default:
    remark = "Invalid Grade";   
}
console.log("Marks",marks);
console.log("Result",result);
console.log("Remarks",remark);

