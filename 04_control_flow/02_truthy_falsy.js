// =========================
// TRUTHY & FALSY VALUES
// =========================

// Falsy values in JS:
// false, 0, -0, 0n (BigInt zero), "", null, undefined, NaN

// Truthy values in JS:
// "0", "false", " ", [], {}, function(){}

// Example:
const userEmail = [];
if (userEmail) {
    console.log("Got user email"); // Runs because [] is truthy
} else {
    console.log("Don't have user email");
}

// -------------------------
// Check if array is empty
// -------------------------
if (userEmail.length === 0) {
    console.log("Array is empty");
}

// -------------------------
// Check if object is empty
// -------------------------
const emptyObj = {};
if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// -------------------------
// Nullish Coalescing Operator (??)
// -------------------------
// Returns the first value that is NOT null or undefined
let val1;

val1 = 5 ?? 10; // 5 (since 5 is not null/undefined)
console.log(val1);

val1 = null ?? 10; // 10
console.log(val1);

val1 = undefined ?? 15; // 15
console.log(val1);

// With multiple ?? operators
val1 = null ?? undefined ?? 20; // 20
console.log(val1);

// -------------------------
// Ternary Operator
// -------------------------
// condition ? value_if_true : value_if_false

const iceTeaPrice = 100;
iceTeaPrice <= 80
    ? console.log("Less than or equal to 80")
    : console.log("More than 80");

// Nested ternary (avoid in real projects for readability)
const marks = 85;
const grade = marks >= 90 ? "A+" :
               marks >= 75 ? "A" :
               marks >= 50 ? "B" : "F";
console.log(`Grade: ${grade}`);
