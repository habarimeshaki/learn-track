//Exercise 1
const numbers = [2, 1, 4, 6, 2, 5, 5];
const sum = numbers.reduce((acc, curr) => acc + curr, 0); // here zero if for starting value of accumulator
console.log(sum);


const skill = { name: "JavaScript", hoursStudied: 12, level: "Intermediate" };

const { level } = skill;
console.log(level);

//Exercise 2
const skills = [
    { name: "HTML", done: true },
    { name: "CSS", done: true },
    { name: "JavaScript", done: false }
];
console.log(skills.filter(s => s.done));

//Exercise 3

const progress = {course : "LearnTrack", percent : 40};
const updated = {...progress, percent: 55};

console.log(updated);
