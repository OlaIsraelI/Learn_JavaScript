//Exercise 8: Reverse a String Using an Index
//Given const word = "terminal";, use a while loop starting at let i = word.length - 1; down to 0 to build and log a reversed string ("lanimret").

const word = "terminal";
let reversed = "";
let i = word.length - 1;

while (i >= 0) {
  reversed += word[i];
  i--;
}
console.log(reversed);
