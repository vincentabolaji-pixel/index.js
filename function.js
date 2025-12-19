console.log("This is function javascript!");
//voting Eligibility Function
function isEligibleToVote(age) {
    if (age >= 18) {
        return "Eligible to vote";
    } else {
        return "Not eligible to vote";
    }
}

// Example usage:
console.log(isEligibleToVote(20)); // Eligible to vote
console.log(isEligibleToVote(16)); // Not eligible to vote

//print number 1-20
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) continue; // skip numbers divisible by 3
    console.log(i);
}

//Average of Numbers in an Array
function calculateAverage(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum / numbers.length;
}

// Example usage:
console.log(calculateAverage([10, 20, 30, 40])); // 25

//Student Pass or Fail Function
function checkPass(student) {
    if (student.grade >= 50) {
        console.log(${student.name} has passed.);
    } else {
        console.log(${student.name} has failed.);
    }
}

// Example usage:
let student1 = {
    name: "Vincent dada",
    age: 24,
    class: "500",
    course: "Botany",
    address: { city: "Lagos", country: "Nigeria" },
    grade: 92
};

checkPass(student1); // Vincent dada has passed.

//Student Grading Function
function gradeStudent(score) {
  if (score >= 75) {
    return "A";
  } else if (score >= 65) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else if (score >= 50) {
    return "D";
  } else {
    return "F";
  }
}

// Example
console.log(gradeStudent(92));
