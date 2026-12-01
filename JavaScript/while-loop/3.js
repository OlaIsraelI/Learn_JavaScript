//Add the numbers of a while loop together (Run sum to N)

const limit = 15;
let sum = 0;
let current = 1;

while (current <= limit) {
  sum += current;
  current++;
}

console.log(sum);
