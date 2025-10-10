function removeTheDuplicatesFromArray(arr) {
  let uniqueArr = [];

  for (let i = 0; i < arr.length; i++) {
    // skip empty or undefined elements
    if (arr[i] === undefined) continue;

    let isDuplicate = false;

    for (let j = 0; j < uniqueArr.length; j++) {
      if (arr[i] === uniqueArr[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      console.log(uniqueArr.length);
      uniqueArr[uniqueArr.length] = arr[i];
    }
  }

  return uniqueArr;
}

const result = removeTheDuplicatesFromArray([1, 2, 3, 4, , 5, 3]);
console.log("Array without duplicates:", result);
