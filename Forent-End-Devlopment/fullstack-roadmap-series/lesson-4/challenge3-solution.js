/*
what does 'expression5' evaluate to? How could you write this in a single line of code (for exercise purpose only)?
*/

/*
const expression1 = 100 % 50;
const expression2 = 100/2;
const expression3 = expression1 < expression2;
const expression4 = expression3 && 300 + 5 === 305;
const expression5 = !expression4;
*/

// expression5 evaulates to false. 

// Single line of code

const expression5 = !((100 % 50 < 100/2) && 300 + 5 === 305);
