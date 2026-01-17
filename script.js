let numbers=[1,2,3,];
// let doubled=numbers.map(x=>x*2);
// console.log(doubled); // [2,4,6]

//or

// for(let i=0;i<numbers.length;i++){
//     console.log(numbers[i]*2);
//     }

//or

// let doubled=numbers.map((x)=>x*2);
// console.log(doubled); // [2,4,6]

//filter method
// let marks=[7,23,34,11,15,28,16,37,4,0];
// let result=marks.filter((x)=>x>=16);
// console.log(result); 


//Q.)take an array with 10 different marks and print the marks and message of pass and fail using if-else. e.g.: 30:"pass"
// let marks=[7,23,34,11,15,28,16,37,4,0];
// let result=marks.filter((x)=>{
//     if(x>=16){
//         console.log(x + ": pass");  
//     }
//     else{
//         console.log(x + ": fail");
//     }
// });


//Q. find out the sum of all the elements inside an array using for loop
// let arr=[10,20,30,40,50];
// let sum=0;
// for(let i=0;i<arr.length;i++){
//     sum=sum+arr[i];
// }
// console.log("The sum is: " + sum);

//or using reduce method
let arr=[1,2,3,4,5];
let res=arr.reduce((acc,current)=>acc+current)
console.log(res);