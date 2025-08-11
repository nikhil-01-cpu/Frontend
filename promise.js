function getProductDetails(laptop) {
  return new Promise((resolve, reject) => {
    console.log("🔍 searching for the product...");
    setTimeout(() => {
      if (laptop) {
        const details = {
          brand: "lenovo",
          price: "Rs: 50,000",
          features: ["processor 5 intel, ram 16 gb, ssd 513, 12th generation"]
        };
        resolve(details);
      } else {
        reject("❌ product details not found");
      }
    }, 5000);
  });
}

async function showProductDetails(laptop) {
  try {
    let details = await getProductDetails(laptop);
    console.log(`Brand of laptop: ${details.brand}`);
    console.log(`Price of laptop: ${details.price}`);
    console.log(`Features of laptop: ${details.features}`);
  } catch (err) {
    console.log(`Error: ${err}`);
  }
}

showProductDetails(true);  // or false
