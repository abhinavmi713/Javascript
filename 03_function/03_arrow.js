// File: 03_arrow_vs_regular.js

/**
 * Using 'this' inside an object method
 * Shows how 'this' refers to the current object
 */
const user = {
    username: "hitesh",
    price: 999,
    welcomeMessage: function () {
        console.log(`${this.username}, welcome to the website.`);
        console.log(this); // Points to user object
    },
};

user.welcomeMessage();
user.username = "sam";
user.welcomeMessage();


/**
 * Global `this`
 */
console.log(this); // {} in Node.js, window in browser


/**
 * Difference in 'this' behavior: Regular vs Arrow Function
 */
function chaiRegular() {
    let username = "hitesh";
    console.log(this.username); // undefined, 'this' does not refer to function scope
}

chaiRegular();

const chaiArrow = () => {
    let username = "hitesh";
    console.log(this); // Refers to lexical/global 'this'
};

chaiArrow();


/**
 * Arrow function variations
 */
const addArrow = (num1, num2) => num1 + num2; // Implicit return
console.log(addArrow(3, 4)); // 7

const getUser = (num1, num2) => ({ username: "hitesh" }); // Return object
console.log(getUser(3, 4)); // { username: 'hitesh' }

