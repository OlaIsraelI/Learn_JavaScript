//Exercise 5: Character-by-Character String Scan
//Given const text = "javascript";, use a while loop with an index let idx = 0; to count how many times the letter "a" appears in text. Log the count.

const text = "javascript";
let idx = 0;
let count = 0;

while (idx < text.length) {
  if (text[idx] === "a") {
    count++;
  }
  idx++;
}

console.log(`Letter "a" count: ${count}`);
