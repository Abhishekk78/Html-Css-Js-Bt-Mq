
// Destructuring in array 

// const fruit = ['Apple','Orange','cherry','grapese']
// const [second,first] = fruit
// console.log(second)
// console.log(first)


// default values 

// const [a,b,c,d,e="banana"] = fruit
// console.log(d)

// swapping using destructuring

// let x = 10 , y = 20;
// [x,y] = [y,x];
// console.log(x,y)


// const [head, ...tails] = fruit
// console.log(tails)


// Destructuring in oject

// const user = {
//     name:'Abhi',
//     age:22,
//     subject:'React.js',
//     address:{
//         city:'Kosamba',
//         zipcode:394120
//     }
// }


// destructuring object 

// const {name,age,address} = user
// console.log(name)
// console.log(age)
// console.log(address)

// remaining variables 

// const {name:uname,age:uage} = user
// console.log(uname)

// Default value

// const {phone= 7016340184} = user
// console.log(phone)

// Nested Obejct destructuring 

// const {address:{city}} = user
// console.log(city)

// Function parameter destructuring

// function PrintUser({name,age}){
//     console.log(`My Name is ${name} and My Age is ${age}`)
// }

// PrintUser(user)



// Spreading in array 

// const odd = [1,3,5,7]
// const even = [2,4,6,8]

// Combine array  using spread op

// const combine = [...odd,...even]
// console.log(combine)

// Copy/Shallow array  using spread op

// const copy = [...odd]
// console.log(copy)

// Spreading into function arguments

// const no =  [10,20,100]
// console.log(Math.max(...no))

// Converting iterable strings/sets to arrays

// const chars =  [...'Abhi']
// console.log(chars)



// const obj = {name:'Abhi',age:22,year:2026}
// const obj1 ={color:'red',theam:'dark',height:25}

// Merging objects (obj1 overrides obj)

// const finalObj = {
//     ...obj,
//     ...obj1,
//     updatedAt:'20-2-2026'
// }

// console.log(finalObj)


// Shallow clone

// const copy = {...obj}
// console.log(copy)

