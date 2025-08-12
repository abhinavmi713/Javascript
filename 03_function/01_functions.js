// File: 01_functions_basics.js

/**
 * Basic named function to print individual characters of a name.
 * Helps understand basic function declaration, definition, and calling.
 */
function sayMyName() {
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}

sayMyName(); // Executes the function


/**
 * Function with parameters and a return value.
 * Shows how to return values from functions for further usage.
 */
function addTwoNumbers(number1, number2) {
    return number1 + number2;
}

const result = addTwoNumbers(3, 5);
console.log("Result:", result); // Output: 8


/**
 * Default Parameters + Input validation
 * Demonstrates how to provide a fallback value and guard against missing input.
 */
function loginUserMessage(username = "sam") {
    if (!username) {
        console.log("Please enter a username");
        return;
    }
    return `${username} just logged in`;
}

console.log(loginUserMessage("hitesh")); // Output: hitesh just logged in
console.log(loginUserMessage());         // Output: sam just logged in


/**
 * Function using Rest Parameters
 * Useful when we don't know how many arguments will be passed.
 * Collects remaining arguments into an array.
 */
function calculateCartPrice(val1, val2, ...num1) {
    console.log("Fixed Values:", val1, val2);
    return num1; // An array of all other values
}

console.log(calculateCartPrice(200, 400, 500, 2000)); // Output: [500, 2000]


/**
 * Passing an object to a function
 * Demonstrates destructuring and dynamic object-based function inputs.
 */
function handleObject(anyobject) {
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

handleObject({ username: "sam", price: 399 });


/**
 * Passing an array to a function
 * Demonstrates indexed access to arrays in function arguments.
 */
const myNewArray = [200, 400, 100, 600];

function returnSecondValue(getArray) {
    return getArray[1]; // Index 1 = second element
}

console.log(returnSecondValue(myNewArray)); // Output: 400