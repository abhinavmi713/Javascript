// ✅ Strings and Built-in Methods
const nameText = "hitesh";
const repoCount = 50;
console.log(`Hello my name is ${nameText} and my repo count is ${repoCount}`); // Template literals

const gameName = new String("hitesh-hc-com");

console.log(gameName.charAt(2));      // ➤ 't' (character at index 2)
console.log(gameName.indexOf('t'));   // ➤ 2 (first occurrence)

const newString = gameName.substring(0, 4); // ➤ 'hite' (from 0 to index 3)
console.log(newString);

const anotherString = gameName.slice(-8, 4); // ➤ empty string (negative index to smaller positive index)
console.log(anotherString);

const newStringOne = "   hitesh    ";
console.log(newStringOne.trim());     // ➤ 'hitesh' (removes leading/trailing spaces)

const url = "https://hitesh.com/abhinav%20mishra";
console.log(url.replace('%20', '-')); // ➤ replaces '%20' with '-'
console.log(url.includes('sundar'));  // ➤ false
console.log(gameName.split('-'));     // ➤ [ 'hitesh', 'hc', 'com' ]

// 🔍 More String Methods with Examples:
console.log(gameName.toUpperCase());   // ➤ 'HITESH-HC-COM'
console.log(gameName.toLowerCase());   // ➤ 'hitesh-hc-com'
console.log(gameName.endsWith('com')); // ➤ true
console.log(gameName.startsWith('hit'));// ➤ true
console.log(gameName.repeat(2));       // ➤ repeats string twice
console.log("abc".padStart(6, "0"));    // ➤ '000abc' (adds padding at start)
console.log("abc".padEnd(6, "0"));      // ➤ 'abc000' (adds padding at end)

/*
📌 Summary:
- Strings are immutable in JS, but we can use many helper methods.
- Common methods: substring(), slice(), trim(), replace(), includes(), split()
- New ones: startsWith(), endsWith(), repeat(), padStart(), padEnd(), toUpperCase(), toLowerCase()
- Use template literals (` `) with ${} for cleaner string building
*/
