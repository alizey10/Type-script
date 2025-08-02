//  union
function combine(num1: number | string, num2: number | string) {
  let result;
  if (typeof num1 === "number" && typeof num2 === "number") {
    result = num1 + num2;
  } else {
    result = num1.toString() + num2.toString();
  }
  return result;
}

const sum = combine(20, 30);
const myname = combine("aliza ", "Mern stack");

console.log(sum, myname);

// Literal Type
// literal type ka mtlb khud ka aik typr ba dein jese conversion iske aage string mein "aliza"
function combine1(
  num1: number | string,
  num2: number | string,
  conversion: "as-number" | "as-string"
) {
  let result;
  if (
    (typeof num1 === "number" && typeof num2 === "number") ||
    conversion === "as-number"
  ) {
    result = +num1 + +num2;
  } else {
    result = num1.toString() + num2.toString();
  }
  return result;
}

const summ = combine1(20, 30, "as-number");
const sum1 = combine1(20, 30, "as-number");

const myname1 = combine1("aliza ", "Mern stack", "as-string");

console.log(summ, myname1, sum1);

// type alias / custom types

// type alias ka matlab hai jese uper humne 22 ki type string ya number define ki to is type ko aik variable mein bta ke us variable ko phr hum as conditions or hr jaga use kren gy
type combinable = number | string | boolean | string[];

function combine2(
  num1: combinable,
  num2: combinable,
  conversion: "as-number" | "as-string"
) {
  let result;
  if (
    (typeof num1 === "number" && typeof num2 === "number") ||
    conversion === "as-number"
  ) {
    result = +num1 + +num2;
  } else {
    result = num1.toString() + num2.toString();
  }
  return result;
}

const summ1 = combine2(20, 30, "as-number");
const sum2 = combine2(20, 30, "as-number");

const myname2 = combine2("aliza ", "Mern stack", "as-string");

console.log(summ1, myname2, sum2);


// type mein equal ka sign lgate hain jbke interface mein equal ka sign ni lgate
type users = {
    name : string ,
    age : number,
    skills : string []
}
const user : users  ={
    name : 'aliza' ,
    age : 15,
    skills :["react", "node"]
    
}
console.log(user);


function greet (user:users){
  console.log(`hi i am ${user.name}`);
  
}
greet(user);