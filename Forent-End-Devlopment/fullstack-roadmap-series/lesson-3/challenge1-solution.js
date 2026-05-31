// Problem 1: Create a boolean variable called 'myBoolean' and set it to 'true'.

const myBoolean = true;

// Problem 2: create a string variable called 'myString' and set it to 'hello world'.

const myString = 'hello world';

// Problem 3: create a number variable called 'firstNumber' and set it to equal to '20'.

const firstNumber = 20;

// Problem 4: create another number variable called 'secondNumber' and set it equal to '40'.
let secondNumber = 40;

// Problem 5: Re-assign 'secondNumber' and set it equal to '80'
secondNumber = 80;

// Problem 6: Create an array called 'myArray' and put 'myBoolean' at index 0, and 'myString' at index 1.
const myArray = ['myBoolean', 'myString'];

// Problem 7: Create an object called 'myObject' and assign 'myArray' to a property called 'firstProperty', and the sum of 'firstNumber'
// and 'secondNumber' to a property called 'sumProperty'
const myObject = {firstProperty: myArray, sumProperty: firstNumber + secondNumber};

// Problem 8: Print 'myObject' to the console
console.log(myObject);

// Problem 9: Print the 'sumProperty' of 'myObject' to the console
console.log(myObject.sumProperty);
// Problem 10: Print the value at index 1 of 'firstProperty'.
console.log(myObject.firstProperty[1]);
