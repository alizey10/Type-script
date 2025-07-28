// object , array , tuple , enum
var person = {
    firstName: "ali",
    age: 7,
    skills: ["react ", "node", "next"],
    products: [10, "Macbook ", "M2"],
    // tuple mein order imp hai agar pehle string hai to pehle type bhi string hog hm pehla number ni dal skte phr
};
var languages;
languages = ["english", "computer"];
var languages2;
languages2 = ["english", "computer", 4, true];
console.log(person.firstName);
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["Author"] = 1] = "Author";
    Role[Role["read_only_user"] = 2] = "read_only_user";
})(Role || (Role = {}));
var human = {
    role: Role.Admin
};
if (human.role === Role.Author) {
    console.log("Author");
}
else if (human.role === Role.Admin) {
    console.log("Admin");
}
else if (human.role === Role.read_only_user) {
    console.log("read_only_user");
}
