// Why is this code invalid? Edit this until it is valid.
/*
const objectVariable = { 
  property1: 'i am property 1';
  property2: 'i am property 2';
  property3: [20, 30, 40];
};

console.log(objectVariable.property3[2]);
*/

// This code is invalid because there should be commas insted of semi-colons after each property is declared. Also property three should not have a
// semi-colon after it. 

// Fixed code

const objectVariable = {
  property1: 'i am property 1',
  property2: 'i am property 2',
  property3: [20, 30, 40]
};

console.log(objectVariable.property3[2]);
