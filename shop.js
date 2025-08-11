const dressmenu =[
    {id:1, name:"shirt", price:1200,brand:"otto" ,available: true},
    {id:2, name:"pant", price:600,brand:"US polo", },
    {id:3, name:"jacket", price:1000,brand:"otto"},
    {id:4, name:"shirt + pant", price:1300,brand:"otto"},
    

]
function displayMenu() {
  console.log("👕 dress menu:");
  dressMenu.forEach(item => {
    console.log(`${item.name} - Rs ${item.price} ${item.available ? "(Available)" : "(Not Available)"}`);
  });
}

function getProductDetails(dress) {
    return new Promise((resolve,reject) => {
        console.log("🔍searching for the product...");
        setTimeout(() => {
            if (dress) {
                const details = {
                    brand: "otto",
                    size: "38",
                    price: "Rs 5000",
                    orderplace: "vizag",
                    name: "nikhil",
                    time: "9:48 pm"
                };
                resolve(details);
            }else {
                reject("❌ product details not found");
            }
        }, 5000);
    });
}

async function showProductDetails() {
    try {
        let details = await getProductDetails(true);
        console.log(`Brand of the shrit: ${details.brand}`);
        console.log(`size of the shrit: ${details.size}`);
        console.log(`price of the shrit: ${details.price}`);
        console.log(`orderplace of the dress: ${details.orderplace}`);
    }
    catch (err) {
        console.log(`error: ${err}`);
    }

}

async function deliverproductDetails(dress) {
    try {
        let details = await getProductDetails(dress);
        console.log(`name of the customer: ${details.name}`);
        console.log(`time of delivered: ${details.time}`);
    }
    catch (err) {
        console.log(`Error:${err}`);
    }

}

showProductDetails();
deliverproductDetails(true);