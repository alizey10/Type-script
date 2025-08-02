//  union
function combine(num1, num2) {
    var result;
    if (typeof num1 === "number" && typeof num2 === "number") {
        result = num1 + num2;
    }
    else {
        result = num1.toString() + num2.toString();
    }
    return result;
}
var sum = combine(20, 30);
var myname = combine("aliza ", "Mern stack");
console.log(sum, myname);
// Literal Type
// literal type ka mtlb khud ka aik typr ba dein jese conversion iske aage string mein "aliza"
function combine1(num1, num2, conversion) {
    var result;
    if ((typeof num1 === "number" && typeof num2 === "number") ||
        conversion === "as-number") {
        result = +num1 + +num2;
    }
    else {
        result = num1.toString() + num2.toString();
    }
    return result;
}
var summ = combine1(20, 30, "as-number");
var sum1 = combine1(20, 30, "as-number");
var myname1 = combine1("aliza ", "Mern stack", "as-string");
console.log(summ, myname1, sum1);
function combine2(num1, num2, conversion) {
    var result;
    if ((typeof num1 === "number" && typeof num2 === "number") ||
        conversion === "as-number") {
        result = +num1 + +num2;
    }
    else {
        result = num1.toString() + num2.toString();
    }
    return result;
}
var summ1 = combine2(20, 30, "as-number");
var sum2 = combine2(20, 30, "as-number");
var myname2 = combine2("aliza ", "Mern stack", "as-string");
console.log(summ1, myname2, sum2);
var user = {
    name: 'aliza',
    age: 15,
    skills: ["react", "node"]
};
console.log(user);
function greet(user) {
    console.log("hi i am ".concat(user.name));
}
greet(user);
