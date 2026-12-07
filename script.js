//Exercise 1 – Student Information

let studentName = "Vel Vizhi";
let age = 18;
let course = "Computer Science";
let college = "SRIT";
let cgpa = 8.5;

console.log("Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);
console.log("College:", college);
console.log("CGPA:", cgpa);

//Exercise 2 – Arithmetic Calculator

let a = 50;
let b = 30;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Remainder:", a % b);

//Exercise 3 – Even or Odd Checker

function checkNumber(number) {
    if (number % 2 === 0) {
        console.log("Even Number");
    } else {
        console.log("Odd Number");
    }
}

checkNumber(8);
checkNumber(15);

//Exercise 4 – Find the Largest Number

function findLargest(a, b, c) {
    if (a >= b && a >= c) {
        console.log("Largest:", a);
    } else if (b >= a && b >= c) {
        console.log("Largest:", b);
    } else {
        console.log("Largest:", c);
    }
}

findLargest(25, 60, 40);

//Exercise 5 – Array Operations

let languages = ["HTML", "CSS", "JavaScript", "Python", "Java"];

console.log("Original Array:", languages);

languages.push("PHP");

console.log("After Adding:", languages);

languages.pop();

console.log("After Removing:", languages);

languages.forEach(function(language) {
    console.log(language);
});

//Exercise 6 – Shopping Cart

let prices = [100, 250, 150, 300, 200];

let total = 0;

for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}

console.log("Total Price:", total);

//Exercise 7 – Employee Object

let employee = {
    name: "Arun",
    role: "Web Developer",
    department: "IT",
    salary: 25000,

    displayDetails: function() {
        console.log("Name:", this.name);
        console.log("Role:", this.role);
        console.log("Department:", this.department);
        console.log("Salary:", this.salary);
    }
};

employee.displayDetails();

//Exercise 8 – DOM Text Changer

let heading = document.getElementById("heading");
let changeButton = document.getElementById("changeBtn");

changeButton.addEventListener("click", function() {
    heading.textContent = "Welcome to JavaScript!";
});

//Exercise 9 – Background Colour Changer

let redButton = document.getElementById("redBtn");
let blueButton = document.getElementById("blueBtn");
let greenButton = document.getElementById("greenBtn");

redButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "red";
});

blueButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "blue";
});

greenButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "green";
});

//Exercise 10 – Mini Addition Calculator

let firstInput = document.getElementById("firstNumber");
let secondInput = document.getElementById("secondNumber");
let calculateButton = document.getElementById("calculateBtn");
let result = document.getElementById("result");

function calculateSum() {
    let number1 = Number(firstInput.value);
    let number2 = Number(secondInput.value);

    let total = number1 + number2;

    result.textContent = "Total: " + total;
}

calculateButton.addEventListener("click", calculateSum);