// Day 1: Variables, Scope & Closures

// Task 1: Variable Declarations
console.log("TASK 1");
var studentName = "Arun";
let score = 50;
score = 75;
const course = "JavaScript";

console.log(studentName);
console.log(score);
console.log(course);

// Task 2: Block vs. Function Scope
console.log("TASK 2");
const checkScope = () => {
  if (true) {
    var first = 10;
    let second = 20;
    const third = 30;
  }
  console.log(first);
};
checkScope();

// Task 3: Variable Shadowing
console.log("TASK 3");
let marks = 80;
const showMarks = () => {
  let marks = 95;
  console.log(marks);
};

showMarks();
console.log(marks);

// Task 4: Early Return in Functions
console.log("TASK 4");
const checkAge = (age) => {
  if (age < 18) {
    console.log("Not eligible");
    return;
  }
  console.log("Eligible");
};

checkAge(16);
checkAge(21);

// Task 5: Counters with Closures
console.log("TASK 5");
const createCounter = () => {
  let count = 10;
  return () => {
    count++;
    console.log(count);
  };
};

let firstCounter = createCounter();
let secondCounter = createCounter();

firstCounter();
firstCounter();
secondCounter();
firstCounter();

// Task 6: Operators & Type Coercion
console.log("TASK 6");
let total = 100;
total += 50;
console.log(total);
console.log(total++);
console.log(total);
console.log(++total);

let result = true + 10;
console.log(result, typeof result);
result += "Ten";
console.log(result, typeof result);
