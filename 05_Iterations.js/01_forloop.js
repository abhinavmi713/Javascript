// --------------------
// 1️⃣ BASIC FOR LOOP
// --------------------
// Syntax: for(initialization; condition; increment/decrement) { ... }

// Example: Counting from 0 to 10
for (let i = 0; i <= 10; i++) {
    // 'i' starts at 0, runs until it reaches 10, increments by 1 each time
    console.log(`Current value of i is: ${i}`);

    // Example conditional check
    if (i === 5) {
        console.log("🎯 5 is my favorite number!");
    }
}

// Note: 'let' makes 'i' block-scoped, so it won’t be accessible outside the loop


// --------------------
// 2️⃣ NESTED FOR LOOPS (LOOP INSIDE LOOP)
// --------------------
// Real-life example: Outer loop = table number, Inner loop = multiplication

for (let table = 1; table <= 3; table++) {
    console.log(`📌 Multiplication table for: ${table}`);
    
    for (let num = 1; num <= 10; num++) {
        console.log(`${table} x ${num} = ${table * num}`);
    }
}


// --------------------
// 3️⃣ LOOPING THROUGH AN ARRAY
// --------------------
let superheroes = ["Flash", "Batman", "Superman"];

for (let index = 0; index < superheroes.length; index++) {
    console.log(`🦸 Superhero: ${superheroes[index]}`);
}

// ⚡ Use-case: Accessing array elements in order


// --------------------
// 4️⃣ REVERSE LOOPING
// --------------------
// Example: Countdown from 5 to 1

for (let countdown = 5; countdown >= 1; countdown--) {
    console.log(`⏳ Countdown: ${countdown}`);
}


// --------------------
// 5️⃣ USING BREAK
// --------------------
// 'break' is used to completely exit the loop when a condition is met

for (let num = 1; num <= 10; num++) {
    if (num === 4) {
        console.log("🚫 Stopping the loop because we found 4");
        break; // Exits loop entirely
    }
    console.log(`Number: ${num}`);
}


// --------------------
// 6️⃣ USING CONTINUE
// --------------------
// 'continue' skips the current iteration and moves to the next one

for (let num = 1; num <= 10; num++) {
    if (num === 4) {
        console.log("⏩ Skipping 4");
        continue; // Skip only this iteration
    }
    console.log(`Number: ${num}`);
}


// --------------------
// 7️⃣ SKIP MULTIPLE VALUES WITH CONTINUE
// --------------------
for (let num = 1; num <= 10; num++) {
    if (num === 3 || num === 7) {
        console.log(`⏩ Skipping number ${num}`);
        continue;
    }
    console.log(`Number: ${num}`);
}



// --------------------
// 8️⃣ SEARCHING IN AN ARRAY (BREAK USE-CASE)
// --------------------
let fruits = ["apple", "banana", "mango", "orange", "grapes"];
let search = "mango";

for (let i = 0; i < fruits.length; i++) {
    if (fruits[i] === search) {
        console.log(`✅ Found ${search} at index ${i}`);
        break; // No need to search further
    }
}


// --------------------
// 9️⃣ LOOPING THROUGH OBJECT PROPERTIES
// --------------------
let student = {
    name: "Abhinav",
    age: 21,
    course: "Computer Science"
};

let keys = Object.keys(student); // Extract property names into an array

for (let i = 0; i < keys.length; i++) {
    let key = keys[i];
    console.log(`${key}: ${student[key]}`);
}


// --------------------
// 🔟 LOOP WITHOUT BODY (TRICK)
// --------------------
// Example: Sum of first 5 numbers without {} block

let sum = 0;
for (let i = 1; i <= 5; sum += i++);
console.log(`Sum of first 5 numbers is: ${sum}`);
