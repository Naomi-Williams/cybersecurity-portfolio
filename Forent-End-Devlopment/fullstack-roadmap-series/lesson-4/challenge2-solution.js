/*
Do the following two blocks of code result in the same answer?
If not, which one would you recommend using and why?
*/

// ==== SNIPPET 1 ==========
const firstNumber = 20;
const secondNumber = '20';

const result = firstNumber === secondNumber;

console.log(result);
// ==== END SNIPPET 1 =====

// ==== SNIPPET 2 =========
const firstNumber = 20;
const secondNumber = '20';

const result = firstNumber == secondNumber;

console.log(result);
// ==== END SNIPPET 2 ====

// The following code blocks wouldn't result in the same answer the first is going to be false while the second will be true.
// Also I'd recommed either of them but I would change the data type of the secondNumber variable from a string to a number. 
