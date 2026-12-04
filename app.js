
//About me page
const Aboutme = {
    name: "Navya",
    skills: "HTML,css",
    age: "18",
};
console.table(Aboutme);

//temperature converter
const celsius = 37;
const fahrenheit = (celsius * 9/5) + 32;
console.log(`${celsius}°C is equal to ${fahrenheit}°F`);

//type report
let name = "Navya";             
let age = 18;                    
let isStudent = true;             
let marks;                      
let salary = null;                
let bigNumber = 1234567890123n;   
let id = Symbol("id");             
let student = { name: "Navya" }; 
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof marks);
console.log(typeof salary);
console.log(typeof bigNumber);
console.log(typeof id);
console.log(typeof student);

//predict and run

console.log(5 + "5");          
console.log("10" - 5);         
console.log("5" * 2);          
console.log(true + 1);         
console.log(false == 0);       
console.log(5 == "5");         
console.log(5 === "5");        
console.log(null == undefined);
console.log(null === undefined);
console.log("" == false);      
console.log("10" + 2 + 3);     
console.log(10 + 2 + "3");     
console.log([] == false);      
console.log([] == 0);          
console.log("2" > 1);