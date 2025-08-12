

/*
✅ Stack vs Heap Memory in JavaScript

📌 Stack:
- Used for storing **primitive data types** (Number, String, Boolean, null, undefined, Symbol, BigInt)
- Stored directly in memory
- Access is fast
- Copy is created when assigning a primitive to another variable

Example:
let a = 10;
let b = a; // b gets a copy of a
b = 20;
console.log(a); // ➤ 10 (original not affected)
console.log(b); // ➤ 20

📌 Heap:
- Used for **non-primitive data types** (Objects, Arrays, Functions)
- Stored by **reference**
- Changing one affects the other if copied

Example:
let obj1 = { name: "Abhinav" };
let obj2 = obj1; // obj2 gets reference to obj1
obj2.name = "Mishra";
console.log(obj1.name); // ➤ 'Mishra' (affected)
console.log(obj2.name); // ➤ 'Mishra'

✅ Why it matters:
- Helps understand bugs related to shared references in objects
- Useful when debugging functions that modify data
*/
