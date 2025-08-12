// ✅ Numbers and Math in JavaScript
const score = 400;
console.log(score); // ➤ 400 (regular number)

const balance = new Number(100);
console.log(balance); // ➤ [Number: 100] (Number object wrapper)

console.log(balance.toString().length); // ➤ 3 (converted to string and length counted)
console.log(balance.toFixed(1));        // ➤ '100.0' (formats with 1 decimal place)

const otherNumber = 123.8966;
console.log(otherNumber.toPrecision(4)); // ➤ '123.9' (total significant digits)

const hundreds = 1000000;
console.log(hundreds.toLocaleString('en-IN')); // ➤ '10,00,000' (Indian number format)

/*
📌 Number Methods:
- toString(): Converts number to string
- toFixed(n): Returns a string with n digits after decimal (good for prices)
- toPrecision(n): Formats number with n total significant digits
- toLocaleString(locale): Returns a formatted string based on region
*/


// ✅ Math Object (Built-in Utility for Numbers)
console.log(Math); // ➤ Math object with constants & functions

console.log(Math.abs(-4));      // ➤ 4 (absolute value)
console.log(Math.round(4.6));   // ➤ 5 (rounds to nearest integer)
console.log(Math.ceil(4.2));    // ➤ 5 (always rounds up)
console.log(Math.floor(4.9));   // ➤ 4 (always rounds down)
console.log(Math.min(4, 3, 6)); // ➤ 3 (smallest value)
console.log(Math.max(4, 3, 6)); // ➤ 6 (largest value)

// ✅ Math.random() ➤ generates a random number between 0 and 1
console.log(Math.random());                 // ➤ e.g., 0.4387345
console.log((Math.random() * 10) + 1);      // ➤ random between 1 and 11
console.log(Math.floor(Math.random() * 10) + 1); // ➤ random integer between 1 and 10

// ✅ Random number between min and max (inclusive)
const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min);

/*
📌 Summary:
- Math.abs(x): Removes negative sign
- Math.round(x): Rounds to nearest
- Math.ceil(x): Rounds up
- Math.floor(x): Rounds down
- Math.min(...args): Smallest
- Math.max(...args): Largest
- Math.random(): Random float [0,1)
- Use formula for range: Math.floor(Math.random() * (max - min + 1)) + min
*/
