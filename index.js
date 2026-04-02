// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const groceryPrices = [1.0, 0.5, 1.25, 3.0, 1.75];

function calculateTotalCost(groceryPrices) {
  let totalCost = 0;
  for (const price of groceryPrices) {
    totalCost += price;
  }
  return totalCost;
}

function applyDiscount(cost, threshold) {
  if (cost > threshold) {
    return cost - cost * 0.1;
    // 0.1 is the discount percentage
  } else {
    return cost;
  }
}

const totalCost = calculateTotalCost(groceryPrices);
console.log(`Grocery Prices: $${totalCost}`);

const threshold = parseInt(
  prompt("What's the threshold price to get discount? ")
);

const discountedTotal = applyDiscount(totalCost, threshold);
console.log(`Total cost with discount (if any): $${discountedTotal}`);
