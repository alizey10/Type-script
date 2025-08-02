// function return type
//jhan parameters dete hain uske aage colon lga ke hum return ka type bhi bta skte hain function ka 
function add(num1, num2) {
    return num1 + num2;
}
console.log(add(20, 30));
function person(name) {
    console.log("Hi my name is ".concat(name));
}
person("aliza");
// let myfunction : Function;
// type ab = number | string;
// myfunction = function(a : ab , b : ab){
// return +a + +b
// }
// console.log(myfunction(2 , 4));
// myfunction = add;
// console.log(myfunction(2,3));
// good practice
var myfunction;
myfunction = add;
console.log(myfunction(3, 3));
// function type and callbacks
function addHandle(num1, num2, cb) {
    var result = num1 + num2;
    cb(result);
}
addHandle(1, 2, function (result) {
    console.log(result);
});
