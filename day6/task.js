const studentNames = ["Amina", "Bilal", "Sara", "Yusuf", "Noura"];

// Example usage:
console.log(studentNames);
//task 67//
const studentNames1 = ["Aminaa", "Billal", "Shara", "Yusufan", "Nourai"];

// Add a new student name
studentNames1.push("Hassan");

// View updated array
console.log(studentNames1); // Output: ["Amina", "Bilal", "Sara", "Yusuf", "Noura", "Hassan"]
//task 68//
const studentNames2 = ["Amina", "Bilal", "Sara", "Yusuf", "Noura"];

// Remove the last student
const removedStudent = studentNames2.pop();

// View updated array and removed student
console.log("Updated Student List:", studentNames2); // Output: ["Amina", "Bilal", "Sara", "Yusuf"]
console.log("Removed Student:", removedStudent);    // Output: "Noura"
//task 69//
const studentNames3 = ["Amina", "Bilal", "Sara", "Yusuf", "Noura"];

// Convert all names to uppercase
const uppercasedNames = studentNames3.map(name => name.toUpperCase());

// View the result
console.log(uppercasedNames); // Output: ["AMINA", "BILAL", "SARA", "YUSUF", "NOURA"]
//task 70//
const studentNames4 = ["Amina", "Bilal", "Sara", "Yusuf", "Noura", "Ali", "Ahmed"];

// Filter names starting with "A"
const namesStartingWithA = studentNames4.filter(name => name.startsWith("A"));

// View the result
console.log(namesStartingWithA); // Output: ["Amina", "Ali", "Ahmed"]
//task 71//
const studentNames5 = ["Amina", "Bilal", "Sara", "Yusuf", "Noura"];

// Print each student name
studentNames5.forEach(name => {
  console.log(name);
});
//task 72//
const book = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99
};

// Example usage:
console.log(book.title);  // Output: The Silent Ocean
console.log(book.author); // Output: Leila Hassan
console.log(book.price);  // Output: 49.99
//task 73//
const book1 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99
};

// Get all property keys
const bookProperties = Object.keys(book1);

// View the result
console.log(bookProperties); // Output: ["title", "author", "price"]
//task 74//
const book2 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99
};

// Get all property values
const bookValues = Object.values(book2);

// View the result
console.log(bookValues); // Output: ["The Silent Ocean", "Leila Hassan", 49.99]
//task 75//
const book6 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99
};

// Add a new property
book.genre = "Mystery";

// View updated object
console.log(book6);

//task 76//
const book7 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99,
  genre: "Mystery"
};

// Remove the price property
delete book7.price;

// View updated object
console.log(book7);

//task 77//
const book8 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99
};

const publisher = {
  name: "Oceanic Press",
  location: "Doha, Qatar"
};

// Merge publisher into book
Object.assign(book8, publisher);

console.log(book8);
//task 78//
const book9 = {
  title: "The Silent Ocean",
  author: "Leila Hassan",
  price: 49.99,
  genre: "Mystery"
};

// Convert to array of key-value pairs
const bookEntries = Object.entries(book9);

// View the result
console.log(bookEntries);
