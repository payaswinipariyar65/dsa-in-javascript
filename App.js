//  a=23;
// console.log(a);
// let a;

//? 1. SUM OF 2 INTEGER:
//   let a = 20;
//   let b= 20;
//   console.log(a+b);
  
  //? 2.  
  //  let a=20;
  //  let b="23";
  //  console.log(a+b);
  //  console.log(typeof(a+b));

   //!its a concatenation

  //  let a=12;
  //  let b=30;
  //  console.log("sum of 12 and 30 is " + (a+b) );
   
  
  //! TYPE COERSION:
// console.log("1"+1);  //[it concatenates only ]
// console.log("1"-1);  // IT CONVERTS STRING INTO THE NUMBER.


// let age= Number(prompt("what is your age"));   // we  tried to convert into number
// // age = Number(age);
// console.log(typeof age);


   //!SWAPING:
  //   let a=10;
  //   let b=20;
  // let c;
  //   c=a; // c=10,a=10
  //   a=b; //a=20, b=20
  //   b=c;//b=10
  //   console.log(a);
  //   console.log(b);
    
   //!second method: 
    // let a = 10;
    // let b= 20;

    // a=a+b; //a=30
    // b= a-b; //b=10;
    // a=a-b; //a=20

    // console.log(a);
    // console.log(b);

    //!third method:

    // let a=10;
    // let b= 20;

    // [a,b]= [b,a]  //array type structure

    // console.log(a,b);
    //*This swapping method is called Destructuring Assignment (specifically Array Destructuring).
    

    //! OPERATORS :

    //?arithematic operator 
    
    // let a=12;
    // let b= 22;
    // console.log(a/b);
    // console.log(Math.floor(a/b));

    

// let a= 7;
// let b= 2;
// console.log(a%b);
// console.log(b%a);
// console.log(Math.floor(b/a));


// let a= 23;
// console.log(a%10);
// console.log(Math.floor(a/100));


//?relational operator:

// console.log(10<15);
// console.log(10<=15);

// console.log(10>15);
// console.log(10>=15);
// console.log(10 !=15);

//?  = ,== ,===



//* logicall operator
//! &&
// console.log(10>8 && 32>5);

//! || (or)
// console.log(23>3 || 32>5);


//* Unary operator :
 // question:
      // let i =11;
      // i=i++ + ++i;
      // console.log(i);
      

      //2.
      let a=11 , b=22;
      let c= a + b + a++ + b++ + ++a + ++b;
      console.log("a="  + a);
      console.log("b=" + b );
      console.log("c=" + c);
      
      
      
//  let i =11;
//  let j = --(i++);



//!  MATH FUNCTIONS:

Math.floor(3.45);
Math.ceil(2.45);
Math.abs(2.46);