// ✅ Type Conversion
let score = "Abhinav";
console.log(typeof score); // string

let valueInNumber = Number(score); // converting to number
console.log(typeof valueInNumber); // number
console.log(valueInNumber);        // NaN (Not a Number)

// Conversion Examples:
// "33" => 33 (valid conversion)
// "33abc" => NaN (invalid number)
// true => 1; false => 0

let isLoggedInStr = "Abhinav";
let booleanIsLoggedIn = Boolean(isLoggedInStr); // true (non-empty string)
console.log(booleanIsLoggedIn);

// Boolean Conversion Summary:
// 1 => true; 0 => false
// "" => false (empty string)
// "Abhinav" => true (non-empty string)

let someNumber = 33;
let stringNumber = String(someNumber); // convert number to string
console.log(stringNumber);            // "33"
console.log(typeof stringNumber);     // string


// *********************** Operations ***********************

let value = 3;
let negValue = -value;
console.log(negValue); // -3

// Arithmetic Operations:
console.log(2 + 2);  // 4
console.log(2 - 2);  // 0
console.log(2 * 2);  // 4
console.log(2 ** 3); // 8 (Exponentiation: 2^3)
console.log(2 / 3);  // 0.666...
console.log(2 % 3);  // 2 (Remainder)

// String Concatenation:
let str1 = "hello";
let str2 = " Abhinav";
let str3 = str1 + str2;
console.log(str3); // hello Abhinav

// Type Coercion Examples:
console.log("1" + 2);     // "12"
console.log(1 + "2");     // "12"
console.log("1" + 2 + 2); // "122"
console.log(1 + 2 + "2"); // "32"

// Expression with Precedence:
console.log((3 + 4) * 5 % 3); // (7 * 5) % 3 = 35 % 3 = 2

// Unary Operators:
console.log(+true);  // 1
console.log(+"");    // 0

// Assignment Chaining:
let num1, num2, num3;
num1 = num2 = num3 = 2 + 2; // All will be assigned 4

// Increment Operator:
let gameCounter = 100;
++gameCounter; // pre-increment
console.log(gameCounter); // 101

/*
📌 Summary of this Section:
- JS allows type conversion: String <-> Number <-> Boolean
- Use Number(), Boolean(), String() constructors to convert types
- Watch out for NaN when converting non-numeric strings
- JS auto-converts during operations (type coercion), which can be tricky
- Arithmetic, concatenation, and precedence can affect the result
- Use parentheses for clarity
*/


// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion