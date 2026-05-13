// function normalFunction(name) {
//     console.log(' Hello ' + name)
// }
// normalFunction('abid')

// Array Function 
// Basic declaration
// const functionName = () => {

// };

// const hello = (a, b) => {
//     return a + b;
// };
// let result = hello(5, 15);
// console.log(result);
const discountCalculator = (price, discount) => {
    return price - (price * discount / 100);
}
console.log(discountCalculator(100, 10));