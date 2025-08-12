/***************************************************************
 * WHILE LOOPS & DO-WHILE LOOPS IN JAVASCRIPT
 * -------------------------------------------------------------
 * A loop allows us to repeat a block of code multiple times.
 * The WHILE loop checks the condition first, then runs the code.
 * The DO-WHILE loop runs the code at least once, then checks the condition.
 ***************************************************************/

/***************************************************************
 * 1. WHILE LOOP - BASIC NUMBER INCREMENT
 ***************************************************************/

let index = 0; // Start counter from 0

// While index is less than or equal to 10, run this block
while (index <= 10) {
    console.log(`Value of index is ${index}`);
    index = index + 2; // Increment by 2
}
// After loop finishes, index will be 12 (because 10 + 2)

/***************************************************************
 * 2. WHILE LOOP - ITERATING THROUGH AN ARRAY
 ***************************************************************/

let myArray = ['flash', 'batman', 'superman'];
let arrIndex = 0; // Start at first element

while (arrIndex < myArray.length) {
    console.log(`Superhero: ${myArray[arrIndex]}`);
    arrIndex++; // Move to the next index
}

/***************************************************************
 * 3. WHILE LOOP - RUNNING UNTIL A CONDITION IS MET
 * Example: Stop when you find a number divisible by 7
 ***************************************************************/

let num = 1;

while (true) { // Infinite loop unless we break
    if (num % 7 === 0) {
        console.log(`Found a number divisible by 7: ${num}`);
        break; // Exit loop
    }
    num++;
}

/***************************************************************
 * 4. WHILE LOOP - SKIP CERTAIN ITERATIONS USING 'continue'
 * Example: Skip numbers divisible by 3
 ***************************************************************/

let counter = 1;
while (counter <= 10) {
    if (counter % 3 === 0) {
        counter++;
        continue; // Skip the rest of the loop for this iteration
    }
    console.log(`Not divisible by 3: ${counter}`);
    counter++;
}

/***************************************************************
 * 5. DO-WHILE LOOP - BASIC USAGE
 * The code inside DO runs at least once, even if the condition is false
 ***************************************************************/

let score = 11; // Start with a value already greater than condition

do {
    console.log(`Score is ${score}`);
    score++;
} while (score <= 10); // This will check AFTER running once

/***************************************************************
 * 6. DO-WHILE LOOP - INPUT VALIDATION EXAMPLE
 * Keep asking user until they enter a number > 0
 * (Here we simulate user input instead of actual prompt)
 ***************************************************************/

let simulatedInputs = [-1, 0, -5, 3]; // Imagine this is user typing
let inputIndex = 0;
let userNumber;

do {
    userNumber = simulatedInputs[inputIndex];
    console.log(`User entered: ${userNumber}`);
    inputIndex++;
} while (userNumber <= 0 && inputIndex < simulatedInputs.length);

console.log(`Final accepted number: ${userNumber}`);

/***************************************************************
 * 7. DO-WHILE LOOP - COUNTDOWN
 ***************************************************************/

let countdown = 5;

do {
    console.log(`Countdown: ${countdown}`);
    countdown--;
} while (countdown > 0);

console.log("Blast off! 🚀");

/***************************************************************
 * KEY POINTS TO REMEMBER:
 * -------------------------------------------------------------
 * WHILE:
 *  - Checks condition first, may run 0 times if false initially.
 * DO-WHILE:
 *  - Runs code first, then checks condition, always runs at least once.
 * 
 * Use WHILE when you don't know exactly how many times to run beforehand.
 * Use DO-WHILE when you must run code at least once before checking.
 ***************************************************************/
