//class Main{
//    evening(){
//        console.log("this is evening");
//    }
//}
//
//let val1=new Main();
//val1.evening();
//
//class employee{
//    constructor(id,ename,salary,dep){
//        this.id=id;
//        this.ename=ename;
//        this.salary=salary;
//        this.dep=dep;
//
//    }
//    display(){
//        console.log(`the employee id${this.id} and name ${this.ename} and salary${this.salary}and the dep${this.dep}`);
//    }
//}
//let b1=new employee(16,"Nikhil",50000,"AIML");
//let b2=new employee(17,"ahmed",50000,"AIML");
//b1.display();
//b2.display();
//class Calculator {
//    multi(a, b) {
//        return a * b;
//
//    }
//    add(a,b){
//        return a+b;
//    }
//}
//let c1 = new Calculator();
//console.log(c1.multi(2, 9));
//console.log(c1.multi(4, 9));
//console.log(c1.add(4, 9));
//c1.Calculator();

class person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    move(){
        console.log(`${this.name} is working in a company`)
    }
}

//class Employee extends person{
//    constructor(name,age,teamsize){
//        super(name,age)//super key is used to call person construtor
//        this.teamsize=teamsize;
//    }
//    try(){
//        console.log(`${this.name} is a manager maintained team size ${this.teamsize}`)
//    }
//}
//
//class Employee1 extends person{
//    constructor(name,age,teamsize){
//        super(name,age)
//        this.teamsize=teamsize;
//    }
//    extra(){
//        console.log(`${this.name} is our new employee joined in our team and the teamsize${this.teamsize}`)
//    }
//}
//
//let v1= new Employee("nikhil",23,10);
//let v2= new Employee1("Rakesh",24,11)
//v1.move()
//v1.try()
//v2.move()
//v2.extra()

class Management{
    constructor(name){
        this.name=name;
    }
}

class teacher extends Management{
    constructor(name,rollno,age){
        super(name)
        this.rollno=rollno;
        this.age=age;
    }
    teach(){
        console.log(`${this.name} is faculty in the malla reddy collage and id of${this.rollno}`)
    }
}

class student extends Management{
    constructor(name,rollno){
        super(name)
        this,rollno=rollno;
    }
    study(){
        console.log(`${this.name} student in the malla reddy collage and rollno${this.roll}`)
    }
}

let v1=new teacher("paparao",1224)
let v2=new student("nikhil",20)
v1.teach()
v2.study()