// I.   Create an array of numbers.
const original_array = [23,45,78,21,98,12,45,67];
console.log(original_array);

// II.	Use the map() method with an arrow function to double every element in the array. 
const doubleArray = original_array.map(num => num * 2);
console.log(doubleArray);

// III.	Use the filter() method with an arrow function to display only the even numbers from the array. 
const evenNumbers = original_array.filter(num => num % 2 === 0);
console.log("EvenNumbers =",evenNumbers);

// IV.	Use the reduce() method with an arrow function to calculate the sum of all elements in the array. 
const sum = original_array.reduce((total, num) => total + num, 0);
console.log("Sum of All Elements",sum);

// V.	Create another array containing student marks and use the filter() method with an arrow function to display only the marks greater than 80. 
const studentMarks = [75, 92, 51, 64, 76, 68, 59, 85, 65];
console.log("Student Marks:", studentMarks);

// VI.	Use the sort() method with an arrow function to arrange the array of numbers in ascending order. 
const sortedNumbers = [...studentMarks].sort((a,b)=> a - b);
console.log("Sorted Array (Ascending):", sortedNumbers);