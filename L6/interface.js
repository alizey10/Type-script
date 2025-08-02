"use strict";
console.log("Hello interface");
// class and interface mein ye diff hai ke interface mein initialize nhi krna prta
let user;
user = {
    name: "Aliza",
    age: 15,
    greet(text) {
        console.log(`${text} ${this.name}`);
    }
};
class Greetable {
    greet(text) {
        console.log(`${text} , ${this.name} , ${this.age}`);
    }
    constructor(n, a) {
        this.name = n;
        this.age = a;
    }
}
console.log(user);
user.greet("hi there , I am");
const p1 = new Greetable("Ali", 4);
p1.greet("Hi i am there");
// extending interface
// interface to interface hmesha extend krta hai
//optional
//outputName ?: string
//yaani outputname ho bhi skta hai or nhi bhi
