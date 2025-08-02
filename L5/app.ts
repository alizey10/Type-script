// unknown , never , any types

// type unknown ka mtlb ke usmei kuch bhi nhi na string na number
let userInput : unknown;
userInput = 10;


let userOutput : any;
let user : string;

user = userOutput;


//never return type

function generateError(message : string , code : number) : never {
    throw{message : message , statusCode:code}
};
const res =  generateError("internel server error", 500);
console.log(res);
