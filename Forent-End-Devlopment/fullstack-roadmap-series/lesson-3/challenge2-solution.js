/* 
There are three thingd wrong with this code. 
Find them and explain why thy are wrong.
*/

const some Number = 20;

someNumber = 50

// 1. Let is supposed to be used instead of const because the someNumber variable is gonna be re-assigned in the future. 
// 2. the some Number variable name has a extra space in it which throws a syntax error
// 3. The last line of code is missing a semicolon

// Fixed code

let someNumber = 20;

someNumber = 50;
