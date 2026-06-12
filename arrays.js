let arr=[2,5,6, "a",62,true];
//accessing the element
console.log(arr[1]);
console.log(arr[5]);

//update 
arr[5]=false;
console.log(arr[5]);

//add the element at end -> push
arr.push(89);
console.log(arr[6]);

//at beg -> unshift
arr.unshift(9);
console.log(arr[0]);
console.log(arr);

//delete from end->pop and from beg-> shift
arr.pop();
arr.shift();
console.log(arr);

//traverse or print
for(let i=0; i<arr.length; i++)
{
   console.log(arr[i]); 
}
//extension of for loop
arr.forEach(i=> {  console.log(i)
});
//to check element present in arr or not?
console.log(arr.includes(78));

//to find index of element
console.log(arr.indexOf("a"));

//function for printing elements
function printElements(arr)
{
    for(let i=0; i<arr.length; i++)
{
   console.log(arr[i]); 
}
}
const students=["john","navneet"];
printElements(students);
//printElements(arr);

let array=[90,"hi",567,89,34,98,143,9754,"world"];
console.log(array);
//to print even numbers
function printeven(array)
{
    for(let i=0; i<array.length; i++)
{
   
   if(typeof array[i]==="number" && array[i]%2==0) 
   {
    console.log("even numbers are:" ,array[i]); 
   }
}
}

printeven(array);
// to print odd numbers
function printElements(array)
{
    for(let i=0; i<array.length; i++)
{
   
   if(typeof array[i]==="number" && array[i]%2!==0) 
   {
    console.log("odd numbers are:" ,array[i]); 
   }
}
}
printElements(array);
//search the element
function seaching(arrays,ele)
{
    for(let i=0; i<arrays.length; i++)
{
   
   if(arrays[i]==ele) 
   {
    console.log("element found at index:" ,i); 
   }
}
}
let arrays=[2,8,95,367,9,5,0]
seaching(arrays,8);
seaching(arrays,904);