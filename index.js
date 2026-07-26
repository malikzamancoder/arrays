alert("i am linked");
// Arrays are a data structure that can hold multiple values at once. They are ordered, meaning that the values are stored in a specific order and can be accessed using an index. In JavaScript, arrays are created using square brackets [] and can hold any type of data, including numbers, strings, objects, and even other arrays.
// Collection Of data
let students = ["John", "Jane", "Doe", "Smith"];
console.log(students);

console.log(students[0]); // Output: John
console.log(students[1]); // Output: Jane
console.log(students[2]); // Output: Doe
console.log(students[3]); // Output: Smith
console.log(students[4]); // Output: undefined (index out of bounds)

// arrsays.push will add an element to the end of the array
students.push("Emily");
console.log(students); // Output: ["John", "Jane", "Doe", "Smith", "Emily"]

// arrays.pop will remove the last element from the array
students.pop();
console.log(students); // Output: ["John", "Jane", "Doe", "Smith"]

// arrays.unshift will add an element to the beginning of the array
students.unshift("Michael");
console.log(students); // Output: ["Michael", "John", "Jane", "Doe", "Smith"]

// arrays.shift will remove the first element from the array
students.shift();
console.log(students); // Output: ["John", "Jane", "Doe", "Smith"]
// arrays.length will return the number of elements in the array
console.log(students.length); // Output: 4

// arrays.indexOf will return the index of the first occurrence of a specified value in the array, or -1 if it is not found
console.log(students.indexOf("Jane")); // Output: 1
// arrays.includes will return true if the array contains a specified value, and false otherwise
console.log(students.includes("Emily")); // Output: false

// Call the functions
//arrows functions
const myArrowFunction = () => {
  console.log("I am an arrow function");
};
myArrowFunction(); // Output: I am an arrow function

const age = [2, 4, 6, 8, 10];
age.map((num) => {
  console.log(num);
});

const addages = age.map((num) => num + 5);
if (addages.some((num) => num > 10)) {
  console.log("You are eligible");
}
console.log(addages); // Output: [7, 9, 11, 13, 15]

//Filter
const eligiblity = age.filter((num) => {
  if (num <= 5) {
    return num;
  }
});

// const names = students.filter(() => {
//     names.includes("J")
//     return names
// });
//Objects
const student = {
  name: "John",
  age: 23,
  DoeslikeCricket: false,
};
console.log(student);
console.log(student["name"]);
console.log(student["age"]);

student["age"] = 30;
student["Hobbies"] = ["playing basketball"];
console.log(student);

// object on my self
const myslef = {
  name: "Ammar",
  age: 17,
  LikeToPlayOnlineFames: true,
  hobbies2: "to read books",
};
console.log(myslef)