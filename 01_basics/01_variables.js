// JavaScript Variable Declaration Notes (with Examples)

// ✅ 1. Variable Declarations
// - const: cannot be reassigned
// - let: can be reassigned, block-scoped
// - var: can be reassigned, function-scoped (avoid using)

const accountId = 144452; // const means this value cannot be changed
let accountEmail = "abhinav@google.com"; // let allows reassignment
var accountPassword = "1235"; // var is outdated and should be avoided
accountCity = "Dehradun"; // ⚠️ Not declared with any keyword (bad practice)
let accountState; // declared but not initialized (value is undefined)

// ❌ accountId = 2; // This will throw an error because accountId is a constant

// ✅ 2. Changing values (only allowed with let and var)
accountEmail = "akm@mishra.com"; // allowed
accountPassword = "27098"; // allowed
accountCity = "Patna"; // allowed because it was implicitly declared

// ⚠️ 3. Avoid using 'var'
// Reason: 'var' does not respect block scope, which can lead to bugs
/*
Example:
if (true) {
    var testVar = "hello";
}
console.log(testVar); // ✅ Works (but should not!)

if (true) {
    let testLet = "world";
}
console.log(testLet); // ❌ Error: testLet is not defined
*/

// ✅ 4. Console Output
console.log(accountId); // prints value of accountId
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);
// console.table is helpful to display multiple values in table format in console

/*
📌 Summary:
- Use 'const' when the value should not change
- Use 'let' for variables that will change
- Avoid 'var' due to confusing scoping behavior
- Always declare variables using let/const to avoid polluting global scope
*/
