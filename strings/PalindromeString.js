// A palindrome is a word, number, or phrase that reads the same forward and backward.

function checkPalindrome(inputStr) {
  let tempStr = inputStr.split("").reverse().join("");

  if (tempStr === inputStr) {
    return `${inputStr} is a Palindrome String`;
  } else {
    return `${inputStr} is not a Palindrome String`;
  }
}

const inputStr = "madamiuytfghj";

const result = checkPalindrome(inputStr);

console.log(result);
