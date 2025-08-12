"use strict"; // ✅ Enforces newer JavaScript standards (strict mode)
// Prevents some silent errors and helps write secure code

// alert(3 + 3); // ❌ This won't work in Node.js environment, only works in browsers

console.log(3 
    +
    3); // ✅ Avoid writing code like this. Readability should be high. Prefer one-line or clear structure.

console.log("Abhinav"); // ✅ Prints "Abhinav" to the console

// ✅ Variable Declarations with Types
let name = "Abhinav";       // string
let age = 18;               // number
let isLoggedIn = false;     // boolean
let state;                  // undefined (no value assigned)

// ✅ JavaScript Data Types Summary:

// number => Integers, decimals etc. (Range: ~±(2^53 - 1))
let num = 42; // example

// bigint => Used for very large integers
// let bigNumber = 1234567890123456789012345678901234567890n;

// string => Text enclosed in quotes ("" or '')
let str = "Hello JS";

// boolean => true or false (used for conditions)
let loggedIn = true;

// null => Intentional absence of value (a standalone value)
let emptyValue = null;

// undefined => A variable declared but not assigned
let notDefined;

// symbol => Unique and immutable value (used for object keys, etc.)
// let sym = Symbol("uniqueId");

// object => Collection of key-value pairs (like a container)
let person = {
    name: "Abhinav",
    age: 18,
    isMember: true
};

// ✅ typeof operator is used to check data types:
console.log(typeof undefined); // 🔁 Output: 'undefined' ➤ variable declared but not assigned
console.log(typeof null);      // 🔁 Output: 'object' ➤ JS quirk (historical bug)

/*
📌 Summary:
- Always use "use strict" to avoid sloppy mistakes.
- Prefer meaningful formatting for better code readability.
- Know the 7 primitive types: number, string, boolean, null, undefined, symbol, bigint
- Use typeof to check data type
- null and undefined are different: null is intentional empty, undefined is uninitialized
*/
