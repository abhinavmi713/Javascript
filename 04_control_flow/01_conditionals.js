// =========================
// CONDITIONAL STATEMENTS
// =========================

// Example variables
const isUserLoggedIn = true;
const temperature = 41;

// Basic if-else
if (temperature === 40) {
    console.log("Temperature is exactly 40°C");
} else {
    console.log("Temperature is not 40°C");
}

console.log("This always executes after the if-else block");

// Comparison Operators:
// < , > , <= , >= , == , != , === , !==
// NOTE: === checks both value and type (STRICT equality)
//       == only checks value (type coercion may occur)

// Example: strict vs loose equality
console.log(2 == "2");  // true  (loose equality)
console.log(2 === "2"); // false (strict equality)

// -------------------------
// If with block-scoped variable
// -------------------------
const score = 200;
if (score > 100) {
    let power = "fly";
    console.log(`User power: ${power}`);
}
// console.log(power); // ❌ Error: power is block-scoped

// -------------------------
// Single-line if (avoid overusing for readability)
// -------------------------
const balance = 1000;
if (balance > 500) console.log("test"), console.log("test2");

// -------------------------
// Multiple else-if conditions
// -------------------------
if (balance < 500) {
    console.log("Less than 500");
} else if (balance < 750) {
    console.log("Less than 750");
} else if (balance < 900) {
    console.log("Less than 900");
} else {
    console.log("Less than or equal to 1200");
}

// -------------------------
// Logical AND (&&) - all must be true
// -------------------------
const debitCard = true;
if (isUserLoggedIn && debitCard && 2 == 2) {
    console.log("Allow to buy course");
}

// -------------------------
// Logical OR (||) - at least one must be true
// -------------------------
const loggedInFromGoogle = false;
const loggedInFromEmail = true;
if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}

// -------------------------
// Switch Statement
// -------------------------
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
        console.log("Default case matched");
        break;
}

// More switch example with number:
const dayNumber = 3;
switch (dayNumber) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Unknown day");
}
