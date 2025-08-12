// File: 04_iife_usage.js

/**
 * Immediately Invoked Function Expressions (IIFE)
 * Purpose:
 * 1. Avoid polluting the global namespace
 * 2. Run code immediately during definition
 * 3. Create private scopes (especially in older JS or modules)
 */

(function chai() {
    // Named IIFE
    console.log(`DB CONNECTED`); // Output: DB CONNECTED
})();

((name) => {
    // Anonymous IIFE with argument
    console.log(`DB CONNECTED TWO ${name}`);
})("hitesh");

/**
 * Additional notes:
 * IIFEs are useful when:
 * - You want to run setup code once without exposing variables
 * - You want to isolate scope in scripts
 * - You want to use module patterns (before `import/export` existed)
 */
