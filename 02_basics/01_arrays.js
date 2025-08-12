/*
✅ Arrays in JavaScript

📌 Declaration
*/
const myArr = [0, 1, 2, 3, 4, 5];
const myHeroes = ["shaktiman", "naagraj"];
const myArr2 = new Array(1, 2, 3, 4);

console.log(myArr[1]); // ➤ 1 (Access by index)

// 📌 Array Methods
myArr.push(6);     // ➤ adds to end
myArr.pop();       // ➤ removes last element
myArr.unshift(9);  // ➤ adds to beginning
myArr.shift();     // ➤ removes first element

console.log(myArr.includes(3));   // ➤ true
console.log(myArr.indexOf(3));    // ➤ 2 (index of element)

const newArr = myArr.join("-");    // ➤ joins elements as string
console.log(newArr);              // e.g., "1-2-3-4-5"

// 📌 Slice vs Splice
console.log("A", myArr);
const myn1 = myArr.slice(1, 3);   // ➤ returns [1,2] ➤ original array not changed
console.log(myn1);
console.log("B", myArr);

const myn2 = myArr.splice(1, 3);  // ➤ removes 3 elements starting from index 1
console.log("C", myArr);          // ➤ original array changed
console.log(myn2);                // ➤ [1,2,3]

// 📌 Combining Arrays
const marvel_heros = ["thor", "Ironman", "spiderman"];
const dc_heros = ["superman", "flash", "batman"];

const allHeros = marvel_heros.concat(dc_heros);     // traditional way
const all_new_heros = [...marvel_heros, ...dc_heros]; // spread operator (modern way)
console.log(all_new_heros);

// 📌 Nested Arrays
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const real_another_array = another_array.flat(Infinity); // ➤ flattens all levels
console.log(real_another_array);

// 📌 Array Check & Conversion
console.log(Array.isArray("Hitesh"));      // ➤ false
console.log(Array.from("Hitesh"));         // ➤ converts string to array of chars
console.log(Array.from({name: "hitesh"})); // ➤ [] ➤ needs keys or values (object is not directly convertible)

// 📌 Create Array from values
let score1 = 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1, score2, score3)); // ➤ [100, 200, 300]

/*
📌 Summary:
- Array methods: push, pop, shift, unshift, includes, indexOf, join
- slice(): extracts a portion ➤ does not modify original
- splice(): removes or replaces ➤ modifies original
- concat/spread: combine arrays
- flat(): flattens nested arrays
- Array.from(): converts iterable (like string) to array
- Array.of(): creates new array from arguments
*/
