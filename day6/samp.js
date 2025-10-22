// 1. Student Data Storage
const students = [
  { name: "Amina", age: 17, marks: 85 },
  { name: "Bilal", age: 18, marks: 78 },
  { name: "Sara", age: 17, marks: 92 },
  { name: "Yusuf", age: 18, marks: 74 },
  { name: "Noura", age: 17, marks: 88 }
];

// 2. Looping Through Students & 3. Calculate Average Marks
let totalMarks = 0;

console.log("📘 Student Details:");
students.forEach(student => {
  console.log(`Name: ${student.name}, Age: ${student.age}, Marks: ${student.marks}`);
  totalMarks += student.marks;
});

const averageMarks = totalMarks / students.length;

// 4. Display Output
console.log(`\n📊 Class Average Marks: ${averageMarks.toFixed(2)}`);
