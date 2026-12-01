//Exercise 10: Skip Multiples & Cap Iterations (continue + Safety Guard)
//Start with let current = 0; let printed = 0;. Use a while loop while printed < 8:
//Increment current (current++).
//If current % 3 === 0, use continue to skip multiples of 3 without printing or counting them.
//Otherwise, log current and increment printed++.

let current = 0;
let printed = 0;

while (printed < 8) {
  current++;
  if (current % 3 === 0) {
    continue;
  }
  console.log(current);
  printed++;
}
