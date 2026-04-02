**Objective:** Create a program that calculates the total cost of groceries for a given list of grocery item prices, prompts the user for a discount threshold, applies a 10% discount if the total cost exceeds the threshold, and displays the initial total cost and the total cost with discount (if any).

## Steps
1. Create an array named `groceryPrices` with numbers representing the prices of each grocery item.
2. Create a function called `calculateTotalCost` that takes an array of grocery item prices as an input and returns the total cost of those items.
3. Inside the `calculateTotalCost` function, initialize a variable named `totalCost` to zero and use a `for...of` loop to iterate through each grocery item price in the input array.
4. Add the price of each grocery item to the `totalCost` within the loop.
5. After the loop, return the `totalCost`.
6. Create a function called `applyDiscount`, which takes the total cost and a threshold as inputs. If the total cost exceeds the threshold, apply a 10% discount to the total cost and return the discounted value; otherwise, return the original total cost.
7. Calculate the total cost of groceries from the `groceryPrices` using the `calculateTotalCost` function, and store the result in a variable named `totalCost`.
8. Display the initial `totalCost` using the format `Grocery prices: $`{totalCost}`.
9. Prompt the user to enter the discount threshold and store the input in a variable named `threshold`. Use `parseInt` to convert the input to an integer value.
10. Apply the discount to the `totalCost` using the `applyDiscount` function, and store the result in a variable named `discountedTotal`.
11. Display the `discountedTotal` using the format `Total cost with discount (if any): $`{discountedTotal}`.

When you run the code, it should prompt the user for a discount threshold, output the initial total cost of the grocery items, and the total cost of the grocery items with discount (if any).

Output example:

```
Grocery prices: $7.5
What's the threshold price to get discount?> 5
Total cost with discount (if any): $6.75
```

<details>
<summary>Full Code</summary>

```javascript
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
  } else {
    return cost;
  }
}

const groceryPrices = [1.00, 0.50, 1.25, 3.00, 1.75];

const totalCost = calculateTotalCost(groceryPrices);
console.log(`Grocery prices: $${totalCost}`);

const threshold = parseInt(prompt("What's the threshold price to get discount?"));

const discountedTotal = applyDiscount(totalCost, threshold);
console.log(`Total cost with discount (if any): $${discountedTotal}`);
```
</details>
