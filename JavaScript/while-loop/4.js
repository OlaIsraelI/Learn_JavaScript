//Exercise 4: Doubling Until a Target
//Start with let balance = 5; let steps = 0;. Use a while loop to keep doubling balance (balance *= 2) and incrementing steps while balance < 100. Log the final balance and steps.

let balance = 5;
let steps = 0;

while (balance < 100) {
  balance *= 2;
  steps++;
}

console.log(`Final balance is ${balance} | The steps taken is ${steps}`);
