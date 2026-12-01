//Exercise 7: Digit Sum of an Integer
//Given let number = 4829;, use a while loop with % 10 (last digit) and Math.floor(number / 10) (drop last digit) while number > 0 to compute the sum of its digits (4 + 8 + 2 + 9 = 23). Log the sum.

let number = 4829;
let sum = 0;

while (number > 0) {
  const lastDigit = number % 10;
  sum += lastDigit;
  number = Math.floor(number / 10);
}

console.log(sum);
