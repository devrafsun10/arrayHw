//task-1
const number = [1,2,3,4]

const sum = number.reduce((prevValue,currentValue)=>{
    return prevValue+currentValue
},0)

console.log(sum);

//task-2 separate numbers and strings from a mixed array

const mixedArr = [1,"kiwi",2,"orange",3,"apple"]

const numbers = mixedArr.filter((item)=>{
   return typeof item === "number"
})

const strings = mixedArr.filter((item)=>{
    return typeof item === "string"
})

console.log(numbers);
console.log(strings);


