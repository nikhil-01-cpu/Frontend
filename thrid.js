function train(ticket){
    return new Promise((resolve,reject)=>{
        console.log("waiting for conformation....");
        setTimeout(()=>{
            if(ticket){
                resolve("your ticket confirm seat no:D7-07");
            }
            else{
                reject("your ticket not confirmed ");
            }
        },6000)
    })
}
train()
   .then(msg => console.log(msg))
   .catch(err => console.log(err))