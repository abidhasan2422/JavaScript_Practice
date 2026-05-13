// //Using for...of
// let fruits = ["Apple", "Mango", "Orange"];

// for (let fruit of fruits) {
//     console.log(fruit);
// }

//map() Method (Creates new array by transforming values.)
// let numbers = [1, 2, 3];
// let double = numbers.map(num => num * 2);
// console.log(double);

//filter() Method(Filters values based on condition.)
// let numbers = [1, 2, 3, 4, 5];

// let even = numbers.filter(num => num % 2 === 0);

// console.log(even);

//reduce() Method (Used to calculate single value.)
// Basic syntax of reduce method 
// array.reduce((accumulator, currentValue) => {

// }, initialValue)


// let numbers = [1, 2, 3];

// let total = numbers.reduce((sum, num) => {
//     return sum + num;
// }, 5);

// console.log(total);

//find() Method Returns first matching value.
let numbers = [5, 10, 15];

let result = numbers.find(num => num > 8);

console.log(result);