// ✅ Comparisons in JavaScript
console.log(2 > 1);   // true
console.log(2 >= 1);  // true
console.log(2 < 1);   // false
console.log(2 == 1);  // false
console.log(2 != 1);  // true

// ✅ Comparisons with string numbers
console.log("2" > 1);    // true ➤ string "2" is converted to number
console.log("02" > 1);   // true ➤ "02" becomes 2

// ✅ Confusing cases with null and undefined
console.log(null > 0);    // false ➤ null is converted to 0 => 0 > 0 is false
console.log(null == 0);   // false ➤ null is only loosely equal to undefined
console.log(null >= 0);   // true ➤ null becomes 0 => 0 >= 0 is true

console.log(undefined == 0); // false
console.log(undefined > 0);  // false
console.log(undefined < 0);  // false

/*
📌 Important:
- Comparisons (>, <, >=, etc.) convert null to number
- Equality (==) does not convert null to 0
- undefined is not equal to anything except undefined (even not null)
*/

// ✅ Strict Equality
console.log("2" === 2); // false ➤ checks both value and type

/*
==  ➤ loose equality (allows type coercion)
=== ➤ strict equality (no coercion, type must match)

Examples:
"2" == 2    ➤ true (string is converted to number)
"2" === 2   ➤ false (different types)
*/
