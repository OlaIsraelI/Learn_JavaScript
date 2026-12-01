//Sum of Multiples of 4: Given const max = 40;, use a for loop with step 4 starting at 4 to sum all multiples of 4 up to 40, then log the total.

const max = 40;
let total = 0;
for (let n = 4; n <= max; n += 4) {
  total += n;
}
console.log(`The sum of multiples of 4 from "4 to 40" is: ${total}`);
