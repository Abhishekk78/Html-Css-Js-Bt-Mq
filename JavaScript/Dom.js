// Dom manuplation using js  

// id

// let para = document.getElementById("para1")
// console.log(para)

// className

// let para2 = document.getElementsByClassName("para2")
// console.log(para2)


// QuerySelector

// let para3 = document.querySelector("#para1")
// console.log(para3)


// let para4 = document.querySelector(".para2")
// console.log(para4)


// QuerySelectorAll

// let para5 = document.querySelectorAll("p")
// console.log(para5)

// TagName 

// let para6 = document.getElementsByTagName("p")
// console.log(para6)


// Function using envent

// function changeText(){
//     let Element = document.getElementById("demo")
//     Element.textContent = "Hello Abhi........."
  
// }


// innerHtml 


// let para = document.getElementById("p")

// para.innerHTML = "<h1>Hello Abhi</h1>"

// console.log(para.innerHTML)


//  innerText or textContent

// let para = document.getElementById("p")
// para.innerText = "<P> Hello hi</P> "
// para.textContent = "Hello Wolrd"

// console.log(para.innerText)
// console.log(para.textContent)



// Style 

// let s = document.getElementById("h1")

// s.style.background="Red"
// s.style.height = "128px"
// s.style.color = "White"




// let s1 = document.getElementById("heading")
// s1.classList.add("active")
// s1.classList.remove("active")


// let s2 = document.getElementById("btn")
// s2.addEventListener("click",()=>{
//     s1.classList.toggle("active")
// })


// let box = document.getElementById("box")
// let btn1 = document.getElementById("btn1")
// let btn2 = document.getElementById("btn2")
// let btn3 = document.getElementById("btn3")



// btn1.addEventListener("click",function(){
//     box.style.height = "80px"
//     box.style.width= "80px"
//    box.style.backgroundColor = "red"
//    box.innerHTML = "red"
// })

// btn2.addEventListener("click",function(){
//     box.style.backgroundColor = "blue"
//    box.innerHTML = "blue"
// })

// btn3.addEventListener("click",function(){
//      box.style.backgroundColor = "Green"
//    box.innerHTML = "green"
// })


// window.addEventListener("load",function(){
//    console.log('Page is loading........')
// })

// window.addEventListener("resize",function(){
//    console.log('Page is resizing......')
// })

// window.addEventListener("beforeunload",()=>{
//    console.log('Page is unloading........')
// })



//  let btn = document.getElementById("demo")
//  let h1 = document.getElementById("h1")

//  btn.addEventListener("mouseover",function(){
//   h1.style.backgroundColor = "red"
//  })

//   btn.addEventListener("mouseleave",function(){
//   h1.style.backgroundColor = "white"
//  })


// let p = document.getElementById("h1")
// let btn = document.getElementById("demo")

// btn.addEventListener("click",function(){
//     p.style.backgroundColor = "red"
//     p.style.color = "white"
// })


// Propogation

let p = document.getElementById("parent")
let c = document.getElementById("child")

p.addEventListener("click", ()=>{
    console.log('Parent is clicked......')
})

c.addEventListener("click",(e)=>{
    e.stopPropagation()

    console.log('Child is clicked.....')
})


// Event Delegation

// let list = document.getElementById("list")

// list.addEventListener("click",(e)=>{
//     if(e.target.tagName === "LI"){
//         console.log(e.target.innerText)
//     }
// })



