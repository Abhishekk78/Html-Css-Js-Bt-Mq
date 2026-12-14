// My Practice

// let arr = [];
// console.log(arr);

// let array = ["Apple","Banana","Grapse","Kiwi",true,false,1,2,3,4,"Abhi"]
// console.log(array);
// console.log(array[0])
// console.log(array[10])

// let Fruit = ["Apple","Banana","Grapse","Kiwi"]
// console.log(Fruit);
// console.log(Fruit[0])


// update an existing array

// let arr = [10,20,30,40,50]
// arr[3] = 100
// arr[4] = 101
// console.log(arr)


// let arr = [1,2,3,4,5]
// arr.push(15)
// console.log(arr)

// let arr = [10,20,30,40]
// arr.pop(40)
// console.log(arr)

// let arr = [20,30,40,50,60]
// arr.unshift(10)
// arr.unshift(5)
// console.log(arr)

// let arr = [5,10,20,30,40]
// arr.shift(5)
// arr.shift(10)
// console.log(arr)


// let a = [1,2,3,4,5]
// let a1 = [6,7,8,9,10]
// let a2 = a.concat(a1)
// console.log(a2)

// let arr = [10,20,30,40,50]
// let arr2 = arr.join("-")
// console.log(arr2)

// let arr = [10,20,30,40]
// let a = arr.slice(0,2)
// console.log(a)

// let arr = [10,20,30,40,50]
// let a = arr.splice(4,4)
// console.log(a)

// let arr = [10,20,30,40,50]
// console.log(arr.indexOf(50))

// let arr = [10,20,30,40,50]
// console.log(arr.lastIndexOf(10))

// let arr = [10,20,30,40,50]
// console.log(arr.includes(40))


// let arr = [10,20,30,40,50]

// arr.map((i)=> {
//     return arr[i]
// })
// console.log(arr)


// let fruit = ["Apple is good ", "Mangago","Orange","DSA"]
// let result = fruit.filter((words)=>words.length < 6)
// console.log(result)


// let arr = [5,10,15,40,50]
// let res = arr.find((x)=> x > 10)
// console.log(res)


// let arr = [10,20,30,40,50]
// let res = arr.findIndex((x)=> x > 10)
// console.log(res)


// In lecture learn 

// let sum = 0 
// let arr = [10,20,30,40,50]

// for(let i=0;i<arr.length;i++){
//     sum+= arr[i]
// }

// console.log(sum)



// let max = arr[0]

// let arr = [10,100,50,70,2,1000]

// for(let i=0;i<arr.length;i++){
//     if(arr[i] > max){
//         max = arr[i]
//     }
// }

// console.log(max)


// let min = arr[i]

// let arr1 = [10,20,30,40,1]

// for(let i=0;i<arr1.length;i++){
//     if(arr1[i] < min){
//         min = arr1[i]
//     }
// }

// console.log(min)



// const arr = [10,20,50,50,30,10]

// let maximum = arr[0]
// let secondmax = -Infinity 

// for(let i=0;i<arr.length;i++){
//     if(arr[i]>maximum){
//         secondmax = maximum;
//         maximum = arr[i];
//     }else if(arr[i]>secondmax && arr[i]!=maximum){
//         secondmax = arr[i]
//     }
// }

// console.log(maximum,secondmax);


// const arr1 = [10,20,50,50,30,10]
// let minimumvalue = arr1[0]
// let secondmin = Infinity;

// for(let i=0;i<arr1.length;i++){
//     if(arr1[i]<minimumvalue){
//         secondmin = minimumvalue
//         minimumvalue = arr1[i]
//     }else if(arr1[i]<secondmin && arr1[i]!=minimumvalue){
//         secondmin = arr1[i]
//     }
// }

// console.log(minimumvalue,secondmin)


// const arr = [10,20,50,50,30,10]

// for(let i=0;i<arr.length;i++){
//     if(arr[i] > 30){
//         console.log(arr[i])
//     }
// }


// let a = 15
// let b = 5
// let temp 
// temp = a 
// a = b
// b = temp

// console.log(a,b)




// let arr = [10,20,30,40,50]

// let sum = 0
// let length = arr.length

// for(let i=0;i<arr.length;i++){
//  avg =  sum += arr[i] 


// }

// avg = sum/length

// console.log(avg)




// let arr = [1,2,4,6,9,12,15,18]
// let evencount = 0
// let oddcount = 0

// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         evencount++
//     }
//     else{
//         oddcount++
//     }
// }

// console.log(evencount,oddcount)


// let arr = [10,20,30,40,50]
// let max = arr[0]
// let min = arr[0]

// for(let i=0;i<arr.length;i++){
//     if(arr[i]>max){
//         max= arr[i]
//     }
//     else if(arr[i]>max && arr[i]<min){
//         min = arr[i]

//     }
// }

// console.log(max,min)



// let arr = [10,20,30,40,50]
// let start = 0
// let end = 4

// for(let i=arr.length-1;i>0;i--){
//     while(start < end){
//         let temp = arr[start]
//         arr[start] = arr[end]
//         arr[end] = temp
//         start++
//         end--
//     }
// }

// console.log(arr)


// let arr = [10,20,30,10,20,50,60,10]

// let count = 0

// for(let i=0;i<arr.length;i++){
//     if(arr[i]=== 10){
//         count ++
//     }
// }

// console.log(count)





// let arr = [10,20,30,10,40,50,10]
// let count = 0

// for(i=0;i<arr.length;i++){
//     while(arr[i] === 10){
//         count ++ 
//     }
// }

// console.log(count)

