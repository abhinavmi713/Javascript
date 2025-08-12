// ✅ Working with Dates in JavaScript
let myDate = new Date();
console.log(myDate.toString());        // ➤ Full readable date & time
console.log(myDate.toDateString());    // ➤ Only date portion
console.log(myDate.toLocaleString());  // ➤ Formatted based on local settings
console.log(typeof myDate);            // ➤ object

// Creating specific dates
// let myCreatedDate = new Date(2023, 0, 23);            // Jan 23, 2023
// let myCreatedDate = new Date(2023, 0, 23, 5, 3);       // Jan 23, 2023 05:03
// let myCreatedDate = new Date("2023-01-14");
let myCreatedDate = new Date("01-14-2023");              // MM-DD-YYYY format
console.log(myCreatedDate.toLocaleString());

// Timestamps (in milliseconds since Jan 1, 1970)
let myTimeStamp = Date.now();
console.log(myTimeStamp);                  // ➤ Current timestamp
console.log(myCreatedDate.getTime());      // ➤ Timestamp of specific date
console.log(Math.floor(Date.now()/1000));  // ➤ Current time in seconds

// Getting parts of the date
let newDate = new Date();
console.log(newDate);                      // Full date
console.log(newDate.getMonth() + 1);       // ➤ Month (0-based, so +1)
console.log(newDate.getDay());             // ➤ Day of week (0 = Sunday)

// Formatting options with toLocaleString
console.log(newDate.toLocaleString('default', {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
}));

/*
📌 Summary:
- Date object represents points in time
- new Date() creates current date-time
- new Date("YYYY-MM-DD") or (yyyy, mm, dd) for custom dates
- Date.now() gives timestamp in ms
- Use getMonth(), getDay(), getTime(), etc. to extract info
- Use toLocaleString() with options for full formatting control
*/
