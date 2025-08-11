////function validatePassword() {
  //  const errorMessage = document.getElementById('errorMessage');
  //  
  //  let username = document.getElementById('username').value;
  //  let password = document.getElementById('password').value;
//
  //  if (username === 'nikhil' && password === 'nikhil@08') {
  //      errorMessage.textContent = ' ';
  //      window.location.href="task.html"
  //      return false;
  //  } else {
  //      errorMessage.textContent = 'invalid username or password';
  //      return false;
  //  }
//}



//function product(mobile){
//    return new Promise((resolve,reject)=>{
//        console.log("search for the project..")
//        setTimeout(()=>{
//            if(mobile){
//                resolve("your product with in 2 days delivered ");
//            }
//            else{
//                reject("the product is out of stock");
//            }
//        },2000); 
//    });
//}

//product(true)
//.then(msg=>console.log(msg))
//.catch(err=>console.log(err))
//
//
//function product(mobile) {
//    return new Promise((resolve, reject) => {
//        console.log("search for the product...");
//        setTimeout(() => {
//            if (mobile) {
//                resolve("Your product will be delivered within 2 days.");
//            } else {
//                reject("The product is out of stock.");
//            }
//        }, 1000);
//    });
//}
//
//product(true)
//    .then(msg => console.log(msg))
//    .catch(err => console.log(err));

//function foodorder(food){
//    return new Promise((resolve,reject) => {
//        console.log("Checking the restarant is open or not");
//        setTimeout(()=>{
//            if (food){
//                resolve("the restarant is open. you can order food");
//            }
//            else{
//                reject("the restarant is not open");
//            }
//        },2000);
//    });
//}
//foodorder(true)
//    .then(msg => console.log(msg))
//    .catch(err => console.log(err))

function recharge(mobile){
    return new Promise((resolve,reject) =>{
        prompt("enter your mobile number of 10 digit");
        console.log("payment pending.....");
        setTimeout(()=>{
            if(mobile.length == 10 ){
                resolve("Payment sucessful");
            }
            else{
                reject("Payment failed,please try again later");
            }
        },5000);
    });
}
recharge(true)
    .then(msg => console.log(msg))
    .catch(err => console.log(err))