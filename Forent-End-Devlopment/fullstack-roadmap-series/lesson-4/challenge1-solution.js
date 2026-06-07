/*
Why doesn't this code work? Try to make it work and guess what the result will be. 
*/

/*
const numberVariable = 0;

numberVariable++;
numberVariable++;
numberVariable++;

console.log(numberVariable)
*/

// This code doesn't work because const was used instead of let which allows for the variable to be reassigned. The result will be 3. 

// Fixed code

let numberVariable = 0; 

numberVariable++;
numberVariable++;
numberVariable++;

console.log(numberVariable);
