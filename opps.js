//function newCar(brand,model,price){
//    return{
//        brand,
//        model,
//        price,
//        display:function(){
//            console.log(`the deatils of the car: ${brand},Model:${model},price:${price}`);
//        }
//    }
//}
//let car=newCar("mercedis","eletric","Rs 5,00,000");
//car.display();
//function details(id,employee_name,salary,department){
//    this.id=id;
//    this.salary=salary;
//    this.department=department;
//    this.move=function(){
//        console.log(`the employee name ${employee_name} is id ${id}`);
//    }
//
//}
//let f1=new details(24,"nikhil","Rs 100000","IT");
function car(brand,price,model,milage,){
        this.brand=brand;
        this.price=price;
        this.model=model;
        this.milage=milage;
        this.move=function(){
            console.log(`the brand`)
        }
    
}



