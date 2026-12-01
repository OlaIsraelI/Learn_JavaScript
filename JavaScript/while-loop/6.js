//Exercise 6: Power of 2 Ceiling Finder
//Given const target = 50;, start with let power = 1;. Use a while loop to multiply power by 2 until power is at least target (greater than or equal to target), then log power.

const target = 50;
let power = 1;

while (power < target) {
  power *= 2;
}

console.log(power);
