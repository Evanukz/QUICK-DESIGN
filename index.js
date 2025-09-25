
// const name="Blessing"
// console.log(name)
// let  a=3
// let b=4
// console.log(a+b)


// const name={
//     firstname:"Blessing",
//     lastName:"joy",
//     middlename:"nice"
// }
// console.log(name.firstname)


// const subject=["name","age","E-mail"]
// console.log(subject[0]);
// console.log(subject[1]);
// console.log(subject[2])


// const students=[
// student1={
// name:"Blessing",
// age:"16",
// Email:"blessing15@gmail.com"
// },

// student2={
// name:"Precous",
// age:"17",
// Email:"precious17@gmail.com"
// },

// student3={
// name:"Vanessa",
// age:"18",
// Email:"vanessa18@gmail.com"
// },

// student4={
// name:"Peace",
// age:"17",
// Email:"peace17@gmail.com"
// },

// student5={
// name:"Ella",
// age:"18",
// Email:"ella18@gmail.com"
// },
// ]
// // console.log(students)


// const paid_students=true
// const unpaid_students=false
// const partially_paid=true

// if (paid_students && unpaid_students&& partially_paid) {
//      console.log("access granted");
     
// }
// else{
//     console.log("denied");
// }

// let  color="red"
// switch (color) {
//     case "red":
//         console.log("stop");
//      ;
//         break;
//            case "yellow":
//                  console.log("ready");



//          break;
//           case "green": 
//             console.log("go")     

//     default:
//         break;
// }


// let day=4
// switch (day) {
//     case 1:
//          console.log("monday")


//         break;
//            case 2:
//             console.log("tuesday")
        
//             break;


//             case 3:
//                 console.log("wednesday")

//                 break;


//                 case 4:
//                     console.log("thursday")

//                     break;


//                     case 5:
//                         console.log("friday")

//                         break;

//                         case 6:
//                             console.log("saturday")

//                             break;

//                             case 7:
//                                 console.log("sunday")

//                                 break;






//     default:
//          console.log("day not included");


//         break;
// // }
//  let year=6
// switch (year) {
//     case 1:
//         console.log("january")
//         break;
//     case 2:
//         console.log("feduary")
//         break;
//     case 3:
//         console.log("march")   
//         break;
//     case 4:
//         console.log("april")     
//         break;
//     case 5:
//         console.log("may") 
//         break;
//     case 6:
//         console.log("june")
//         break;
//     case 7:
//         console.log("july")
//         break;
//     case 8:
//         console.log("august")
//         break;
//     case 9:
//         console.log("september")
//         break;
//     case 10:
//         console.log("october")
//         break;
//     case 11:
//         console.log(november)
//         break;
//     case 12:
//         console.log("december")
//         break;
//     default:
//         console.log("month not included")
//         break;
// }


// for( let i =1; i<=7;i++){
//     console.log(i);
// }
// for ( let i =1; i<=10;i++){
//     console.log(i)
// }

// for (
//     let i=3;i<=31;i+=2
// ){
//     console.log(i)
// }
// for (
//     let i=3;i<=31;i+=2
// ){
//     console.log(i)
// }
// const studentname=["evan","emmanuel","peace","Ella","Precious"]
// for(
//     let i=0; i<studentname.length; i++){
// console.log(studentname[i]);

//     }
// for( let i =1; i<=7;i++){
//     console.log(i);
// }
// for ( let i =1; i<=10;i++){
//     console.log(i)
// }
// for (
//     let i=2;i<=31;i+=2
// ){
//     console.log(i)
// }
// for (
//     let i=2;i<=50;i+=2
// )
//     console.log(i)
// for (
//     let i=5;i>50;i+2
// ){
    
// }



// function add(x,y){
//     return x+y
// }
// let result=add(5,6)
// console.log(result)



// let anotherresult=add(6,7)
// console.log(anotherresult);


// function number(x,y){
// console.log(anotherresult);
// }


// function CheckevenNumbers() {
//     if (number %2 ==0) {
//         console.log(number+"is even");
//     } else {
//         console.log(number + "is odd number");
//     }
// }
// CheckevenNumbers(4)
// CheckevenNumbers(7)


// function printLargestNumber(numbers){}
//     if (numbers.length === 10){
//         console.log("array is empty");
//         return;
//     }

//     let largest = numbers[15];
//     for (let i=1; i< numbers.length; i++) {
//         if (numbers[i] >largest) {
//             largest=numbers[i];
//         }
//         console.log("The largest number is:", largest);
//     }
   
//     printLargestNumber([3, 7, 2, 9, 5,]);



//    function printEvenNumbers(numbers) {
//     if (numbers.length === 0) {
//         console.log("Array is empty");
//         return;
//     }

//     for (let i = 0; i < numbers.length; i++){
//         if (numbers[i] % 2 ===10) {
//             console.log(numbers[y]);
//         }
//     }
//    }

//    printEvenNumbers([3, 6, 9, 12, 15, 20,])


// function checkTheLargestnumber(arry){
//     let largest = arry[0]
//     for (let i = 1; i < arry.lenght;i++){
//         if (arry[i] > largest) {
//             largest =arry[i];
//         }
        
//     }
//     return largest;
// }
// console.log(checkTheLargestnumber([2,25,50,10]));
   
// function checkHighestNumbers() {
//     if (number %2 ==0) {
//         console.log(number+"is high");
//     } else {
//         console.log(number + "is not high");
//     }
// }
// checkHighestNumbersheckHNumbers(4)
// checkHighestNumbersheckevenNumbers(7)



let numbers=[10,6,8,4,0,3,1];
let highest=numbers[0];
for (let i=1; i <numbers.length; i++){
    if(numbers [i]> highest){
        highest=numbers[i];
    }
}
console.log("the highest number is:", highest)
