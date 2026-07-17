//create array 
//array method ( slice , splice )
//[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]


//Use slice() to create a new array containing 20, 30, 40.

let numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let newNumbers = numbers.slice (1, 4);


//Use splice() to remove 30 and 40 from the original array.
numbers.splice(2, 2);


//print both of the arrays
console.log("New Array:", newNumbers);
console.log("Original Array:", numbers);