let numbers=[20,5,4,12,14];
//map
let a =numbers.map((ele) => ele*ele);
console.log(a);

let num=[8,6,34,9];
//map
let b =num.map((ele) => ele+ele);
console.log(b)

//filter
let no=[9,57,35,3,95,90];
let c =no.filter((ele) => ele%2==0);
console.log(c);

//array of objects
let persons=[
    {
        id:1,
        name:"daman",
        age:20
    },
    {
        id:2,
        name:"navneet",
        age:24
    },
    {
        id:3,
        name:"riya",
        age:18
    },
    {
        id:5,
        name:"heeya",
        age:16
    },


]
let arr =persons.filter((u) => u.age>=18);
console.log(arr);

//finding the element

let array =persons.find((v) => v.id>=3);
console.log(array);
