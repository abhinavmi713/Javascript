/************************************************************
 *                  EXTRA EXAMPLES
 ************************************************************/

// Example 1: Reverse loop
for (let i = 10; i >= 1; i--) {
    // console.log(`Countdown: ${i}`);
}

// Example 2: Loop with custom step size (increment by 2)
for (let i = 0; i <= 10; i += 2) {
    // console.log(`Even number: ${i}`);
}

// Example 3: Sum of first N numbers using loop
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum += i; // sum = sum + i
}
// console.log(`Sum of first 5 numbers is: ${sum}`);

// Example 4: Search in array using break
let fruits = ["apple", "banana", "grapes", "mango"];
let searchFruit = "grapes";
for (let i = 0; i < fruits.length; i++) {
    if (fruits[i] === searchFruit) {
        // console.log(`${searchFruit} found at index ${i}`);
        break; // stop searching once found
    }
}

// Example 5: Skip multiple values using continue
for (let i = 1; i <= 10; i++) {
    if (i === 3 || i === 7) {
        // console.log(`Skipping ${i}`);
        continue;
    }
    // console.log(`Number: ${i}`);
}

// Example 6: Looping over string characters
let name = "JavaScript";
for (let i = 0; i < name.length; i++) {
    // console.log(`Character at ${i} is ${name[i]}`);
}

// Example 7: Using for loop to create a pattern
let pattern = "";
for (let i = 1; i <= 5; i++) {
    pattern += "* "; // add stars
    // console.log(pattern);
}

// Example 8: Loop with break inside nested loop (search stop)
let numbers = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let found = false;
for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers[i].length; j++) {
        if (numbers[i][j] === 5) {
            // console.log(`Found 5 at row ${i} col ${j}`);
            found = true;
            break; // break inner loop
        }
    }
    if (found) break; // break outer loop
}