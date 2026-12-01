//Repeat a Tag: Given const tag = "[JS] "; const times = 6;, use a for loop to build a single string containing tag repeated 6 times ("[JS] [JS] [JS] [JS] [JS] [JS] "), then log it.

const tag = "[JS] ";
const times = 6;
let result = "";

for (let i = 0; i < times; i++) {
  result += tag;
}

console.log(result);
