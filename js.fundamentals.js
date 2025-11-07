// javascript basics
// =====================================================================================

// use console.log() to print messages to  the console.
console.log("Hello,Word! Let`s learn some javascript.");

// -------------------------------------------------------------------------------------
// 1.VARIABLE DECLARATION
// --------------------------------------------------------------------------------------
//Variables are like containers for storing data values.

//`let` is used for variables whose valuecan change.
let age = 25;
console.log("Initial age:", age); //output:Initial age :25
age =26; // The value can be updated.
console.log("updated age:" ,  age); //output:updated age: 26

//`const` is used for constants,whose value cannot be changed once assigned.
const birthYear = 1999;
console.log("Birth Year:",BirthYear);//output:Birth Year:1999
// birthYear = 2000; // This line would cause an error !uncomment to see.

console.log("play score:", score); //output: play score:100

console.log("/n--- End of variable Declaration---/n");

// 2. DATA TYPES
// ----------------------------------------------------------------------------------
//Javascript has several built-in data types.

//spring:Textual data, enclosed in quotes.
const name ="Alice";
console.log("Name(string):",name);
//Number:Integers or floating-point numbers.
let accountBalance = 150.75;
console.log("Balance (number):", accountBalance);

//Boolean: Represents true or false.
let isActive = true;
console.log("Is Active? (Boolean);" , isActive);
// object: A collection of key-value pairs.
const person = {
    firstName:"john",
    lastName:"Doe",
    age:30
};
console.log("person(object):", person);
console.log("person`s first name",person .firstName);
//Access properties with dot notation



// 3. ARITHMETIC OPERATORS
// -----------------------------------------------------------------------------------
// Used to perform mathematical calculations.

let a = 10;
