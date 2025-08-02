// unknown , never , any types
// type unknown ka mtlb ke usmei kuch bhi nhi na string na number
var userInput;
userInput = 10;
var userOutput;
var user;
user = userOutput;
//never return type
function generateError(message, code) {
    throw { message: message, statusCode: code };
}
;
var res = generateError("internel server error", 500);
console.log(res);
