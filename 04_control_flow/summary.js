// File: 05_conditionals.js

/**
 * Conditional statements in JavaScript
 * They control the flow of execution based on certain conditions.
 *
 * Key Operators:
 *  - Comparison: <, >, <=, >=, ==, !=, ===, !==
 *  - Logical: && (AND), || (OR), ! (NOT)
 */

// Example 1: Basic if-else
const isUserLoggedIn = true;
const temperature = 41;

if (temperature === 40) {
    console.log("Temperature is exactly 40");
} else {
    console.log("Temperature is not 40");
}
console.log("End of temperature check\n");

// Example 2: Block scope in if statement
const score = 200;
if (score > 100) {
    let power = "fly"; // Block-scoped variable
    console.log(`User power: ${power}`);
}
// console.log(power); // Would cause ReferenceError because 'power' is block scoped

// Example 3: One-line if statement
const balance = 1000;
if (balance > 500) console.log("Balance > 500"), console.log("Another action");

// Example 4: else-if chain for multiple ranges
if (balance < 500) {
    console.log("Balance less than 500");
} else if (balance < 750) {
    console.log("Balance less than 750");
} else if (balance < 900) {
    console.log("Balance less than 900");
} else {
    console.log("Balance is 900 or more");
}

// Example 5: Logical AND (&&)
const userHasDebitCard = true;
if (isUserLoggedIn && userHasDebitCard) {
    console.log("Allow user to buy course");
}

// Example 6: Logical OR (||)
const loggedInFromGoogle = false;
const loggedInFromEmail = true;
if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in via Google or Email");
}

// Example 7: NOT (!) operator
const isAdmin = false;
if (!isAdmin) {
    console.log("Access denied: Admins only");
}

// Example 8: Nested conditions
const age = 25;
const hasID = true;
if (age >= 18) {
    if (hasID) {
        console.log("Entry allowed");
    } else {
        console.log("No ID: Entry denied");
    }
} else {
    console.log("Underage: Entry denied");
}

// Example 9: Ternary operator
const accessMessage = age >= 18 ? "Adult access granted" : "Minor access denied";
console.log(accessMessage);

// Example 10: Switch statement
const month = "march";
switch (month) {
    case "jan":
        console.log("January");
        break;
    case "feb":
        console.log("February");
        break;
    case "march":
        console.log("March");
        break;
    case "april":
        console.log("April");
        break;
    default:
        console.log("No valid month matched");
        break;
}

/**
 * Tips:
 * 1. Use === to avoid type coercion.
 * 2. Use early returns or switch to reduce nesting.
 * 3. Switch is best for fixed value checks, not ranges.
 * 4. Ternary is great for simple decisions, but avoid making it overly complex.
 */
