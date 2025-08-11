const foodMenu = [
  { id: 1, name: "Pizza", price: 250, available: true },
  { id: 2, name: "Burger", price: 150, available: true },
  { id: 3, name: "Pasta", price: 200, available: false },
  { id: 4, name: "Salad", price: 100, available: true },
];

function displayMenu() {
  console.log("🍽️ Food Menu:");
  foodMenu.forEach(item => {
    console.log(`${item.name} - Rs ${item.price} ${item.available ? "(Available)" : "(Not Available)"}`);
  });
}

function findFoodByName(name) {
  return new Promise((resolve, reject) => {
    console.log(`🔎 Searching for "${name}"...`);
    setTimeout(() => {
      const foodItem = foodMenu.find(
        item => item.name.toLowerCase() === name.toLowerCase()
      );
      if (!foodItem) {
        reject(`❌ Sorry, we don't have "${name}" on the menu.`);
      } else {
        resolve(foodItem);
      }
    }, 1500);
  });
}

function placeOrder(foodItem) {
  return new Promise((resolve, reject) => {
    console.log("🛒 Placing order...");
    setTimeout(() => {
      if (!foodItem.available) {
        reject(`❌ Sorry, ${foodItem.name} is currently not available.`);
      } else {
        resolve(foodItem);
      }
    }, 2000);
  });
}

function processPayment(amount) {
  return new Promise((resolve, reject) => {
    console.log("💳 Processing payment...");
    setTimeout(() => {
      const success = Math.random() > 0.1; // 90% chance success
      if (success) {
        resolve("✅ Payment successful");
      } else {
        reject("❌ Payment failed. Please try again.");
      }
    }, 3000);
  });
}

async function orderFoodByName(foodName) {
  try {
    displayMenu();

    const foodItem = await findFoodByName(foodName);
    console.log(`Found: ${foodItem.name} - Rs ${foodItem.price}`);

    const orderedItem = await placeOrder(foodItem);
    console.log(`Order placed for: ${orderedItem.name}`);

    const paymentStatus = await processPayment(orderedItem.price);
    console.log(paymentStatus);

    console.log(`🎉 Enjoy your ${orderedItem.name}!`);
  } catch (error) {
    console.log(error);
  }
}

// Test the flow with manual search (change the string to test)
orderFoodByName(prompt("enter your food item."));  // Available item
// orderFoodByName("pasta");   // Unavailable item
// orderFoodByName("sushi");   // Not on menu
