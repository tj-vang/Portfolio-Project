// ==============================
// Part 2: Variables and Data Types
// ==============================

// A variable is like a box where we can store information.
// "let" means the box can change later, "const" means it cannot change.

const myName = "TJ";   // This box holds a text value (called a string)
let myAge = 25;         // This box holds a number
const isCool = true;    // This box holds true/false (boolean)

// typeof tells us what kind of data is inside the box
console.log("// Part 2");
console.log("myName is a:", typeof myName); // should say "string"
console.log("myAge is a:", typeof myAge);   // should say "number"
console.log("isCool is a:", typeof isCool); // should say "boolean"

// ==============================
// Part 3: Operators
// ==============================

// Arithmetic operators
let yearsUntil30 = 30 - myAge;  // subtract
let doubleAge = myAge * 2;      // multiply

// Logical operator (checks true/false)
let canDrive = (myAge >= 16);   // am I old enough to drive?

// Conditional operator
// If my age is 18 or older, say "Adult". Otherwise, say "Minor".
let lifeStage = (myAge >= 18) ? "Adult" : "Minor";

console.log("\n// Part 3");
console.log("Years until I’m 30:", yearsUntil30);
console.log("Double my age:", doubleAge);
console.log("Can I drive?", canDrive);
console.log("Life stage:", lifeStage);

// ==============================
// Part 4: Type Conversion
// ==============================

// Implicit conversion
// Adding a number and a string turns the number into a string.
console.log("\n// Part 4: implicit conversion");
console.log("5 + '3' =", 5 + "3"); // becomes "53" (string)

// Explicit conversion
console.log("\n// Part 4: explicit conversion");
console.log("Number('42') =", Number("42"));   // string to number → 42
console.log("String(100) =", String(100));     // number to string → "100"
console.log("Boolean(0) =", Boolean(0));       // 0 → false
console.log("Boolean('hi') =", Boolean("hi")); // non-empty string → true