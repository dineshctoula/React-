// variable and constant
const name="Dinesh"
let score=10
score=score+5

console.log(name,score)
// templates literal bhanincha  
console.log(`Hello ${name}, your score is ${score}`
)

const price=4
const items=3
console.log('Total is: ', price*items)
console.log(typeof name, typeof score, typeof price, typeof items)







// function in react 


function add(a,b){
    return a+b
}
const double=(n)=>n*2
const greet=(name="World")=>`Hello ${name}`
console.log(add(2,3))   
console.log(double(5))
console.log(greet())
console.log(greet("Dinesh"))




// objects in react 

const user={name:"Dinesh", age:25, isAdmin:true}
console.log(user.name,user.age, user.isAdmin)


const older={ ...user, age:3}
console.log(older)
// ... operator ley chae value copy garna milcha, tyo chai original object ma change gardaina
console.log(user.age)



// arrays in js 


const fruits=["apple","banana","orange"]
console.log(fruits[0],fruits[1],fruits[2])
console.log(fruits.length)
fruits.push("grapes")
console.log(fruits)
fruits.pop()
console.log(fruits)


// lists in js 


const tasks=[
    {id:1, text:"Do laundry", completed:false},
    {id:2, text:"Clean room", completed:true},
    {id:3, text:"Buy groceries", completed:false}

]
const title=tasks.map((task)=>task.text)
console.log(title)
const open=tasks.filter((task)=>!task.completed)
console.log(open)


const task=tasks.find((task)=>task.id===2)
console.log(task)



// condition in js 


const user1={name:"Dinesh", age:25, isAdmin:true}
const loggedIn=true

console.log(loggedIn ? `Hello ${user1.name}` : "Please log in"       )
console.log(user1.isAdmin ? "You have admin access" : "You are not an admin"    )
console.log(user1.age>=18 ? "You are an adult" : "You are a minor"    )


// math.js

export const TAX=0.1    
export function withTax(price){
    return price*(1+TAX)
}
export default function withoutTax(price){
    return price
}