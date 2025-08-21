function countVowels(inputStr) {
  const vowels = "aeiou";

  const count = {};

  for (let i = 0; i < inputStr.length; i++) {
    let ch = inputStr[i];
    if (vowels.includes(ch)) {
      count[ch] = (count[ch] || 0) + 1;
    }
  }

  return count;
}

const inputStr = "issach";

const result = countVowels(inputStr);

console.log(result);

// count = {}
// ch = "a"

// First time
// count["a"] = (count["a"] || 0) + 1
//            = (undefined || 0) + 1
//            = 0 + 1
//            = 1
// count = { a: 1 }

// Second time 'a' appears
// count["a"] = (count["a"] || 0) + 1
//            = (1 || 0) + 1
//            = 1 + 1
//            = 2
// count = { a: 2 }
