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


