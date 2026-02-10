// ===============================
// JS Practice 1 - Delta
// ===============================

// 1. var, let, const scope
function variableScope() {
    var a = 10;    // function scoped
    let b = 20;    // block scoped
    const c = 30;  // block scoped

    console.log("Scope values:", a, b, c);
}
variableScope();

/*
Difference:
var  -> function scoped
let  -> block scoped
const -> block scoped & cannot be reassigned
*/


// 2. Fruits array second element
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
    return arr[1];
}
console.log("Second Fruit:", getSecondFruit(fruits));


// 3. push() and pop()
function modifyArray(arr) {
    arr.push("New Item");
    arr.pop();
    return arr;
}
console.log("Modified Array:", modifyArray([1,2,3]));


// 4. Square numbers using map()
function squareNumbers(arr) {
    return arr.map(num => num * num);
}
console.log("Squared:", squareNumbers([1,2,3,4]));


// 5. Filter odd numbers
function getOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}
console.log("Odd Numbers:", getOddNumbers([1,2,3,4,5,6]));


// 6. Person greeting
const person = {
    name: "Mithilesh",
    age: 22,
    occupation: "Student"
};

function greet(p) {
    console.log(`Hello, my name is ${p.name} and I am a ${p.occupation}.`);
}
greet(person);


// 7. Rectangle area
function rectangleArea(rect) {
    return rect.width * rect.height;
}
console.log("Rectangle Area:", rectangleArea({width: 5, height: 4}));


// 8. Object keys
function getKeys(obj) {
    return Object.keys(obj);
}
console.log("Object Keys:", getKeys(person));


// 9. Merge objects
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}
console.log("Merged Object:", mergeObjects({a:1}, {b:2}));


// 10. Sum using reduce()
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
console.log("Sum:", sumArray([1,2,3,4]));
