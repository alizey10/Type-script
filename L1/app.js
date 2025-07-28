function app(num1, num2, print) {
    if (print) {
        console.log(num2 - num1);
    }
    else {
        return num1 + num2;
    }
}
;
var n1 = 20;
var n2 = 80;
var printresult = true;
app(n1, n2, printresult);
// console.log(ans);
