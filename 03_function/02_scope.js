// File: 02_scope_and_hoisting.js

/**
 * Demonstrates block-level scope using `let` and `const`
 */
let a = 300;
if (true) {
    let a = 10;
    const b = 20;
    console.log("INNER scope value of a:", a); // 10 (block scoped)
}

console.log("OUTER scope value of a:", a); // 300
// console.log(b); // Error: b is not defined


/**
 * Lexical scoping: Inner function accessing outer variable
 */
function one() {
    const username = "hitesh";

    function two() {
        const website = "youtube";
        console.log(username); // Can access outer scope
    }

    two();
    // console.log(website); // Error: website not accessible here
}

one();


/**
 * Nested block scoping with `if` statements
 */
if (true) {
    const username = "hitesh";
    if (username === "hitesh") {
        const website = "youtube";
        console.log(username + website); // Valid inside this block
    }
    // console.log(website); // Error
}
// console.log(username); // Error


/**
 * Hoisting demonstration
 * Function declarations are hoisted, function expressions are not.
 */
console.log(addone(5)); // Works
function addone(num) {
    return num + 1;
}

// console.log(addTwo(5)); // Error: Cannot access 'addTwo' before initialization
const addTwo = function (num) {
    return num + 2;
};

console.log(addTwo(5));
