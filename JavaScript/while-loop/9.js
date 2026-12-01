//Exercise 9: First Vowel Position (break)
// //Given const phrase = "rhythm and blues";, use a while loop and let i = 0; to find the index of the first vowel (a, e, i, o, u, case-insensitive). Use break as soon as you find it so you stop scanning early, and log the index (or -1 if none exists).

const phrase = "rhythm and blues";
const vowels = "aeiou";
let i = 0;
let firstVowelIndex = -1;

while (i < phrase.length) {
  const ch = phrase[i].toLowerCase();
  if (vowels.includes(ch)) {
    firstVowelIndex = i;
    break;
  }
  i++;
}

console.log(`The First Vowel Index is: ${firstVowelIndex}`);
