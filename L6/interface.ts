console.log("Hello interface");
// object dikhe ga kese usko interface kehte hain


interface Person {
    name :string;
    age : number;
    greet(text : string) :  void
}
// class and interface mein ye diff hai ke interface mein initialize nhi krna prta
let user : Person ;
user = {
    name : "Aliza",
    age : 15,
    greet(text){
        console.log(`${text} ${this.name}`);
        
    }
}

class Greetable implements Person{
    name: string;
    age: number;
    greet(text: string): void {
        console.log(`${text} , ${this.name} , ${this.age}`);
        
    }
    constructor(n : string , a : number){
        this.name = n;
        this.age = a;
    }
}
console.log(user);
user.greet("hi there , I am")

const p1 = new Greetable("Ali" , 4)
p1.greet("Hi i am there")



// extending interface
// interface to interface hmesha extend krta hai

//optional

//outputName ?: string
//yaani outputname ho bhi skta hai or nhi bhi
