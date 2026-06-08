//My fav fruit
let fruit: string = "Apple";
console.log("My favorite fruit is:", fruit);

//Function to double a number
function double(num: number): void{
    console.log("Double value is:",num*num);
}
double(2);

//Person class with sayHello()
class Person{
    name1:string;
    constructor(name1:string){
        this.name1 = name1;
    }
    sayHello(): void{
        console.log("Hello, Good Morning!!");
    }
}

/* Creating person obj
    and calling sayHello() function*/
    
let person = new Person("Manu");
person.sayHello();