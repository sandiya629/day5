function calculateGrade(marks) {
  // 1. Total & Average Calculation
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;

  // 2. Grade Assignment
  let grade;
  if (average >= 90) {
    grade = "A";
  } else if (average >= 75) {
    grade = "B";
  } else if (average >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // 3. Display Result
  console.log("Total Marks:", total);
  console.log("Average Marks:", average.toFixed(2));
  console.log("Grade:", grade);
}

// Example usage:
const studentMarks = [85, 78, 92, 88, 76]; // User input as an array
calculateGrade(studentMarks);
