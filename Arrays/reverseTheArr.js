// Reverse an array in place without using built-in methods.

function reverseArr(arr) {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;

    start++;
    end--;
  }
  return arr;
}

console.log(reverseArr([9, 8, 7, 6, 5, 4, 3, 2]));
