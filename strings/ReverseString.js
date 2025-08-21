function reverseString(inputStr) {
  //declate the vrivale for the store the reversed string values by temp;

  let tempStr = "";

  for (let i = inputStr.length - 1; i >= 0; i--) {
    //assign  each char to temp string
    tempStr = tempStr + inputStr[i];
  }

  return tempStr;
}

const inputStr = "Hello world";

const result = reverseString(inputStr);

console.log(
  "Original String is :[ ",
  inputStr,
  " ] Reversed String is  :[ ",
  result,
  " ]"
);

// function reverseString(str) {
//   return str.split("").reverse().join("");
// }

// console.log(reverseString("issach"))
