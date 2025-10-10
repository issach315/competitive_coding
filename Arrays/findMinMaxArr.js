// 1. Find the maximum and minimum elements in an array.

function findMinMaxFromArr(arr) {
  let min = arr[0];
  let max = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    } else {
      min = arr[i];
    }
  }
  return {min,max};
}

const output = findMinMaxFromArr([2,4,6,8])
console.log(output)
