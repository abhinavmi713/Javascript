
/*
✅ Objects in JavaScript

📌 Types:
- Singleton: Created using `Object.create()`
- Object literals: Created using `{}`
*/

// 📌 Symbol usage in object keys
const mySym = Symbol("key1");

const JsUser = {
    name: "Hitesh",
    "full name": "Hitesh Choudhary",
    [mySym]: "mykey1",         // symbol as key
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
};

console.log(JsUser.email);           // ➤ dot notation
console.log(JsUser["email"]);        // ➤ bracket notation
console.log(JsUser["full name"]);    // ➤ required for keys with spaces
console.log(JsUser[mySym]);          // ➤ accessing Symbol key

JsUser.email = "hitesh@chatgpt.com";
Object.freeze(JsUser);              // prevents further modification
JsUser.email = "hitesh@microsoft.com"; // won't change

// 📌 Adding functions inside objects
JsUser.greeting = function() {
    console.log("Hello JS user");
};
JsUser.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}`);
};

console.log(JsUser.greeting());      // ➤ Hello JS user
console.log(JsUser.greetingTwo());   // ➤ Hello JS user, Hitesh

// 📌 Creating object using constructor
// const tinderUser = new Object();
const tinderUser = {};               // both are valid

// Adding properties dynamically
tinderUser.id = "123abc";
tinderUser.name = "Sammy";
tinderUser.isLoggedIn = false;

console.log(tinderUser);

// 📌 Nested objects
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
};

console.log(regularUser.fullname.userfullname.firstname);

// 📌 Combining objects
const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "a", 4: "b"};
const obj4 = {5: "a", 6: "b"};

// const obj3 = Object.assign({}, obj1, obj2, obj4); // traditional
const obj3 = {...obj1, ...obj2}; // modern (spread)
console.log(obj3);

// 📌 Array of objects
const users = [
    { id: 1, email: "h@gmail.com" },
    { id: 2, email: "x@gmail.com" },
    { id: 3, email: "y@gmail.com" }
];

console.log(users[1].email); // ➤ x@gmail.com

// 📌 Object methods
console.log(Object.keys(tinderUser));    // ➤ array of keys
console.log(Object.values(tinderUser));  // ➤ array of values
console.log(Object.entries(tinderUser)); // ➤ array of key-value pairs
console.log(tinderUser.hasOwnProperty('isLoggedIn')); // ➤ true

// 📌 Object destructuring
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
};

const { courseInstructor: instructor } = course;
console.log(instructor); // ➤ hitesh

// 📌 JSON Format (used in APIs)
/*
{
    "name": "hitesh",
    "coursename": "js in hindi",
    "price": "free"
}
*/

// 📌 Array of empty objects (placeholder structure)
[
    {},
    {},
    {}
]

/*
📌 Summary:
- Objects can store mixed types (strings, arrays, functions)
- Bracket notation needed for space or Symbol-based keys
- Object.freeze() locks the object
- Destructuring simplifies variable assignment
- Use Object.keys(), values(), entries(), hasOwnProperty() for utilities
*/
