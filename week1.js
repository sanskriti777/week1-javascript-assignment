// Assignment 1 - JavaScript Deep Dive
// Author: Sanskriti Keshari

// let and const

let internship = "MERN Stack Intern";
const company = "WDC";

console.log(`Role: ${internship} at ${company}`);

// Student Data
const students = [
{ name: "Sanskriti", marks: 85, city: "Kanpur" },
{ name: "Riya", marks: 72, city: "Bangalore" },
{ name: "Aman", marks: 55, city: "Delhi" },
{ name: "Priya", marks: 90, city: "Bangalore" },
{ name: "Rahul", marks: 40, city: "Mumbai" },
{ name: "Ananya", marks: 78, city: "Bangalore" },
{ name: "Karan", marks: 61, city: "Pune" },
{ name: "Neha", marks: 95, city: "Lucknow" },
{ name: "Rohit", marks: 58, city: "Kanpur" },
{ name: "Simran", marks: 88, city: "Bangalore" }
];

// Arrow Function + Filter
const topStudents = students.filter(
student => student.marks > 60
);

console.log("\nStudents with marks above 60:");
console.log(topStudents);

// Reduce - Average Marks
const totalMarks = students.reduce(
(sum, student) => sum + student.marks,
0
);

const averageMarks = totalMarks / students.length;

console.log(`\nAverage Marks: ${averageMarks}`);

// Filter Bangalore Students
const bangaloreStudents = students.filter(
student => student.city === "Bangalore"
);

console.log("\nStudents from Bangalore:");
console.log(bangaloreStudents);

// Destructuring
const { name, marks, city } = students[0];

console.log("\nFirst Student Details:");
console.log(`Name: ${name}`);
console.log(`Marks: ${marks}`);
console.log(`City: ${city}`);

// Async / Await
const getMessage = async () => {
return "Week 1 Assignment Completed Successfully";
};

const showMessage = async () => {
const message = await getMessage();
console.log(`\n${message}`);
};

showMessage();
