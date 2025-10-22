function greet() {
  console.log("Hello, World!");
}

// Call the function
greet();
function cube(num) {
  return num ** 3;
}

// Example usage:
console.log(cube(4)); // Output: 64
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

// Example usage:
console.log(checkEvenOdd(7)); // Output: "Odd"
console.log(checkEvenOdd(12)); // Output: "Even"
function factorial(n) {
  if (n < 0) {
    return "Factorial is not defined for negative numbers.";
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Example usage:
console.log(factorial(5)); // Output: 120
function addNumbers(a, b) {
  return a + b;
}

// Example usage:
console.log(addNumbers(5, 7)); // Output: 12
function findLargest(a, b, c) {
  return Math.max(a, b, c);
}

// Example usage:
console.log(findLargest(10, 25, 17)); // Output: 25
function isPalindrome(str) {
  // Remove non-alphanumeric characters and convert to lowercase
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  // Compare the cleaned string with its reverse
  return cleaned === cleaned.split("").reverse().join("");
}

// Example usage:
console.log(isPalindrome("Racecar"));        // Output: true
console.log(isPalindrome("Hello, World!"));  // Output: false
function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

// Example usage:
console.log(celsiusToFahrenheit(0));   // Output: 32
console.log(celsiusToFahrenheit(25));  // Output: 77
function calculateSimpleInterest(principal, rate, time) {
  // Formula: Simple Interest = (Principal × Rate × Time) / 100
  return (principal * rate * time) / 100;
}

// Example usage:
console.log(calculateSimpleInterest(1000, 5, 2)); // Output: 100
function reverseArray(arr) {
  return arr.slice().reverse();
}

// Example usage:
console.log(reverseArray([1, 2, 3, 4])); // Output: [4, 3, 2, 1]
function countVowels(str) {
  // Convert string to lowercase and match all vowels
  const matches = str.toLowerCase().match(/[aeiou]/g);
  // Return the number of matches, or 0 if none found
  return matches ? matches.length : 0;
}

// Example usage:
console.log(countVowels("Hello World")); // Output: 3
console.log(countVowels("Rhythm"));      // Output: 0
const doubleArray = arr => arr.map(num => num * 2);

// Example usage:
console.log(doubleArray([1, 2, 3, 4])); // Output: [2, 4, 6, 8]
function executeCallback(callback) {
  if (typeof callback === "function") {
    callback();
  } else {
    console.log("Provided argument is not a function.");
  }
}

// Example usage:
executeCallback(() => {
  console.log("Callback function executed!");
});
function executeCallback(callback) {
  if (typeof callback === "function") {
    callback();
  } else {
    console.log("Provided argument is not a function.");
  }
}

// Example usage:
executeCallback(() => {
  console.log("Callback function executed!");
});
