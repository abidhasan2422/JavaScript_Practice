/* What is an Object?
An object stores data in: key: value 
// Basic Syntax 
let objectName = {
    key: value
}

*/
// let user = {
//     name: "Abid",
//     age: 25,

// };

// user.city = "Sirajganj" // add value in object 
//     //delete user.age; // delete user object
// console.log(user);
// //console.log(user["name"]);

//Array inside Object

let student = {
    name: "Abid",
    skills: ["HTML", "CSS", "JavaScript"]
};

// console.log(student.skills[1]);

// for (let skill of student.skills) {
//     console.log(skill)
// }
for (let skill of student.skills) {
    console.log(skill)
}