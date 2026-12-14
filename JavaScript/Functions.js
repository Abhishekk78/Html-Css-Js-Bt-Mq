// Function with parameter and arguments 


// function Greet(name){
//  console.log('My name is :', name);
// }

// Greet("Abhishek");

// Function with parameter but no pass argument

// function Greet(name="Abhishek"){
//  console.log("My Name is : " + name);
// }

// Greet();


// Function with return statement

// function Add(a,b){
//     return a + b ;
// }

// const result = Add(10,20);
// console.log(`Addition is : ${result}`);


// Types of functions 

// Named Function


// function Greet(){
//  return "Hello Abhi.......";
// }

// console.log(Greet());


//  Anonymous Function

// const Greet = function(){
//     return "Hello world !";
// }

// console.log(Greet());

// Function Expression

// const Add = function(a,b){
//     return a + b ;
// }

// console.log("The Addtion is : " +  Add(50,10));


// Arrow Function  1 

// const sqaure = (n) =>{
//     return n * n;
// }
// console.log(sqaure(4));

// Arrow Function  2

// const sqaure = n => n*n;
// console.log(sqaure(4));

//Immediately Invoked Function Expression (IIFE)

// (function(){
//     console.log('Click ME');
// })();

//Callback Functions


// function num(n,callback){
//     return callback(n);
// }

// const double = (n) => n * 2 ;

// console.log(num(2,double));

// Constructor Function

 function Person(name,age){
    this.name = name;
    this.age = age;
 }

 const user = new Person("Abhi",27);
 console.log(user.name);
 console.log(user.age);