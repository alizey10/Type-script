// basic class

// class Department{
//     name : string;
//     constructor( n : string){
//         this.name = n;
//     }
//     describe(this:Department){
//         console.log("Department" , this.name);

//     }
// }

// const accounting = new Department("Accounting")
// accounting.describe();

// const accountCopy = {
//     name : "aliza",
//     describe : accounting.describe
// }

// // console.log(accountCopy.describe);
// accountCopy.describe();

//........................................................................................................................................

// private , public access modifier

// class Department {
// //   public  name: string;
// //   private employe: string[];
//   constructor(  public  name: string , private employe: string[]) { //shorthand
//     // this.name = name;
//     // this.employe = [];
//   }
//   describe(this: Department) {
//     console.log("Department", this.name);
//   }
//   addEmploye(emp: string) {
//     this.employe.push(emp);
//   }
//   employeInformation(){
//     console.log('number of employe :', this.employe.length);
//     console.log(this.employe);

//   }
// }

// const accounting = new Department("Accounting" , []);
// accounting.describe();
// accounting.addEmploye("aliza");
// accounting.addEmploye("ali")
//   accounting.employeInformation();
//.............................................................
//private route example
//   accounting.employe=["abc"]
//   accounting.employeInformation();
//..........................................................................................................................................

//readonly modifier

// class Department {
//   public name: string;
//   private employe: string[];
//   private readonly id : string;
//   constructor(n: string) {
//     //shorthand
//     this.name = n;
//     this.employe = [];
//     this.id = 'd1'; // only once you can initialize  --- read only ka mtlb hai ke aik hi baar usko initialize krskte jese id =d1 to dbara d2 ni change krkste
//   }
//   describe(this: Department) {
//     console.log("Department", this.name);
//   }
//   addEmploye(emp: string) {
//     this.employe.push(emp);
//   }
//   employeInformation() {
//     console.log("number of employe :", this.employe.length);
//     console.log(this.employe);
//   }
// }
//..............................................................................................................................................

// inheritance
// override properties, protected access modifier
// setter and getter method


class Department {
  public name: string;
  protected employe: string[];
  private readonly id : string;
  constructor(id : string,n: string) {
    //shorthand
    this.name = n;
    this.employe = [];
    this.id = 'd1'; // only once you can initialize  --- read only ka mtlb hai ke aik hi baar usko initialize krskte jese id =d1 to dbara d2 ni change krkste
  }
  describe(this: Department) {
    console.log(`Department(${this.id}) , ${this.name} `);
  }
  addEmploye(emp: string) {
    this.employe.push(emp);
  }
  employeInformation() {
    console.log("number of employe :", this.employe.length);
    console.log(this.employe);
  } 
}

class AccountingDepartment extends Department{
constructor(id : string ,private reports : string[]){
super(id , "Accounting")
}
addReport(text : string){
    this.reports.push(text)
}
printReport(){
    console.log(this.reports);
}
addEmploye(emp: string): void {
    if(emp === "Ali"){
        return;
    }
    this.employe.push(emp)
}
get getReports(){
    if(this.reports.length > 0){
        return this.reports
    }throw new Error("Report not found")
}
set setReports (value : string){
  if(!value){
    throw new Error("Please pass valid value")
  }
  this.reports.push(value);
}
}

const accDep = new AccountingDepartment("d1",[]);
accDep.describe();
accDep.addEmploye("Ali")
accDep.employeInformation();
accDep.addReport("Bugs")
// accDep.printReport();
console.log(accDep.getReports);
accDep.setReports = "Code Review Error";
console.log(accDep.getReports);
 
//..........................................................................................................................................
// static method

class Department2 {
  public name: string;
  protected employe: string[];
  private readonly id : string;
  constructor(id : string,n: string) {
    //shorthand
    this.name = n;
    this.employe = [];
    this.id = 'd1'; // only once you can initialize  --- read only ka mtlb hai ke aik hi baar usko initialize krskte jese id =d1 to dbara d2 ni change krkste
  }
  describe(this: Department2) {
    console.log(`Department(${this.id}) , ${this.name} `);
  }
  addEmploye(emp: string) {
    this.employe.push(emp);
  }
  employeInformation() {
    console.log("number of employe :", this.employe.length);
    console.log(this.employe);
  } 
  static getSalary(){
    return {
      salary : 5000000
    }
  }
}
// static ke andar new object create krne ki zrorat nhi hoti
const salary = Department2.getSalary();// without creting object , we can access by its class name
console.log(salary);
//..................................................................................................................................
// abstract classes 


abstract class Department3{
  name : string;
  protected employe: string[] =[];
  protected readonly id : string;
  constructor(id : string , n : string){
   this.id = id;
   this.name=n;
  }
  abstract describe(this : Department3) : void
  abstract displayName(): void
}
class Subclass extends Department3{
  constructor(id : string , private reports : string[]){
    super(id , 'Accounting')
  }
  describe(): void {
  console.log("Department" , this.id);
    
  }
  displayName(): void {
    console.log(this.name);
    
  }
}

const subclass = new Subclass("D1", [])
subclass.describe();