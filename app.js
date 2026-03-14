  document.getElementById('loan-form').addEventListener('submit',function(e){
     document.getElementById('results').style.display="none"; 
     document.getElementById('loading').style.display="block"; 

    setTimeout(calculate, 2000); 
    e.preventDefault();
        
    });
  

   
  function calculate(e){
    const amount =document.getElementById('loan_amount') 
    const intrest =document.getElementById('intrest')
    const years =document.getElementById('years') 
    const monthlypay =document.getElementById('monthly pay')
    const totalamount =document.getElementById('total amount') 
    const totalintrest =document.getElementById('total intrest')

    
    const principle = parseFloat(amount.value)
    const claculatedIntrest= parseFloat(intrest.value)/100/12;
    const calculatedPayment= parseFloat(years.value)*12;
    const  x=Math.pow(1+claculatedIntrest,calculatedPayment);
    const monthly=(principle*x*claculatedIntrest)/(x-1 );
    if(isFinite(monthly)){
        monthlypay.value=monthly.toFixed(2);
        totalamount.value=(monthly*calculatedPayment).toFixed(2);
        totalintrest.value=(monthly*calculatedPayment-principle).toFixed(2);
        document.getElementById('results').style.display="block"; 
        document.getElementById('loading').style.display="none"; 

    } else{
        showAlert('please enter the amounts')
    }

    e.preventDefault();
  }
  function showAlert(error){
     const errorDiv=document.createElement('div');
     errorDiv.className='alert alert-danger';
     errorDiv.appendChild(document.createTextNode(error));
      const heading=document.querySelector('.heading-display-5');
      const card=document.querySelector('.card');
      card.insertBefore(errorDiv,heading);
      setTimeout(function(){
document.querySelector('.alert').remove();
      } ,3000); 
  } 

//function declaration and expression
// function greet(){
//     return 1995;
// }
// console.log(greet());

// function greet(firstname="gourav"){
//   return `hello ${firstname}`;
// } 
// console.log(greet('mani'));

//function expresion

// const mul=function(a,b){
// return a*b;
// }
// console.log(mul(2,2));

 //IIFE-- immediatly invokable function expession
//  (function(name){
//   console.log('IIFEran..');
//  })();
//  const person={
//   getBirthday:function(day){
//     return `june ${day};`
//   },
//  }; 
//  console.log(person.getBirthday(2));

//swiches

// const color='yellow';
// switch(color){
//   case "red":
//     console.log("color is red");
//     break;
//     case "blue":
//       console.log("color is blue");
//       break;
//       default:
//         console.log("neither blue nor red");
// } 

// const dayOfWeek= new Date().getDay();
// let day;
// switch(dayOfWeek){
//   case 0:
//     console.log("sunday");
//     break;
//     case 1:
//     console.log("monday");
//     break;
//     case 2:
//     console.log("tue");
//     break;
//     case 3:
//     console.log("wed");
//     break;
//     case 4:
//     console.log("thu");
//     break;
//     case 5:
//     console.log("fri");
//     break;
//     case 6:
//     console.log("sat");
//     break;
//     // default:
//     //   console.lo
    
// }console.log(day);

//scopes #local#global
// const col="blue";
// function abc(){
//   const message="hi";
// console.log(message);
// const col="red";
// console.log(col);//local variable has hihest priority than global variable.
// console.log(col);//can access the global variable inside the blok.
// }
// function nnn(){
//   const message="hlo";
//   console.log(message);//their is no problem same variable intwo functions.
                           
// }
// abc();
// nnn();

//var vs let

// function start(){
//   for(var i=0;i<5;i++){
//     if(true){
//       let col='blue';
//       console.log(col);
//     }
   
//   }
//    console.log(i);//i valu 5 is  accessibale ouside the for loop in var
// }
// start();
// var Attr=25;//it appends window object
// let age1=27;//wil not append


//var>- functional csope
//const and let-> block scope
  

//DOM-> document object model

//single element selector
//document.getelementByID
//document.
