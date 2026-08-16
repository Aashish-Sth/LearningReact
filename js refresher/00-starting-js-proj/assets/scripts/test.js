//func to tranform an array to an array of objects

function transformToObjects(arr) {
  return arr.map((item) => item * 3);
}

const arr = [1, 2, 3, 4, 5, 6];
const newArr = transformToObjects(arr);

console.log(newArr);
