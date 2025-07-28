// object , array , tuple , enum

const person: {
  firstName: string;
  age: number;
  skills: string[];
  products: [number, string, string];
} = {
  firstName: "ali",
  age: 7,
  skills: ["react ", "node", "next"],
  products: [10, "Macbook ", "M2"],
  // tuple mein order imp hai agar pehle string hai to pehle type bhi string hog hm pehla number ni dal skte phr
};

let languages: string[];
languages = ["english", "computer"];
let languages2: any[];
languages2 = ["english", "computer", 4, true];
console.log(person.firstName);

enum Role {Admin , Author , read_only_user}
const human = {
    role : Role.Admin
}

if(human.role === Role.Author){
    console.log("Author");
    
}else if(human.role === Role.Admin){
    console.log("Admin");
}else if (human.role === Role.read_only_user){
    console.log("read_only_user");
    
}