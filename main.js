const readline = require('readline-sync');
let score = 0;

let personName = readline.question("Please enter your name:");
console.log("Greetings " + personName + ", Welcome to today's quiz!");
console.log("This quiz has 5 questions and covers some topics that you have learned so far.")

let answer1 = readline.question("Question 1: What is the output of 5%2 in JavaScript? ");
if (answer1.toLowerCase() === "1") {
  console.log("Correct!");
    score++;
} else {
  console.log("Incorrect! The correct answer is 1.");
}

let answer2 = readline.question("Question 2: Which data type is used to represent true or false values in JavaScript? ");
if (answer2.toLowerCase() === "boolean") {
  console.log("Correct!");
    score++;
} else {
  console.log("Incorrect! The correct answer is Boolean.");
}

let answer3 = readline.question("Question 3: What is the type of programming where you define the desired outcome and let the language, database, or library figure out the best way to get there? ");
if (answer3.toLowerCase() === "declarative programming") {
  console.log("Correct!");
    score++;
} else {
  console.log("Incorrect! The correct answer is Declarative Programming.");
}

let answer4 = readline.question("Question 4: What is the output of String(4) + 2 in JavaScript? ");
if (answer4.toLowerCase() === "42") {
  console.log("Correct!");
    score++;
} else {
  console.log("Incorrect! The correct answer is 42.");
}  

let answer5 = readline.question("Question 5: What is the command to creat an empty file in Gitbash? ");
if (answer5.toLowerCase() === "touch") {
  console.log("Correct!");
    score++;
} else {
  console.log("Incorrect! The correct answer is touch.");
}

console.log("Your total score is: " + score + " out of 5");
if (score > 3) {
    console.log("Congratulations!");
} else {
    console.log("Good effort, keep practicing!");
};
