// Задание 1
const reverseArray = [1, 5, 4, 10, 0, 3];
for (let index = reverseArray.length - 1; index >= 0; index -= 1) {
  console.log(reverseArray[index]);
}

// Задание 2
const indexArray = [1, 5, 4, 10, 0, 3];
console.log(indexArray.indexOf(4));

// Задание 3
const joinedArray = [1, 3, 5, 10, 20];
console.log(joinedArray.join(" "));

// Задание 4
const nestedArray = [];
for (let row = 0; row < 3; row += 1) {
  const nestedRow = [];
  for (let column = 0; column < 3; column += 1) {
    nestedRow.push(1);
  }
  nestedArray.push(nestedRow);
}
console.log(nestedArray);

// Задание 5
const appendedArray = [1, 1, 1];
appendedArray.push(2, 2, 2);
console.log(appendedArray);

// Задание 6
const sortedArray = [9, 8, 7, "a", 6, 5];
sortedArray.sort();
const lettersRemoved = sortedArray.filter((item) => typeof item === "number");
console.log(lettersRemoved);

// Задание 7
const guessArray = [9, 8, 7, 6, 5];
const guessedNumber = prompt("Угадайте число:");
if (guessedNumber !== null) {
  alert(guessArray.includes(Number(guessedNumber)) ? "Угадал" : "Не угадал");
}

// Задание 8
const stringToReverse = "abcdef";
console.log(Array.from(stringToReverse).reverse().join(""));

// Задание 9
const flatArray = [[1, 2, 3], [4, 5, 6]];
console.log(flatArray.flat());

// Задание 10
const randomArray = [];
for (let index = 0; index < 10; index += 1) {
  randomArray.push(Math.floor(Math.random() * 10) + 1);
}
console.log(randomArray);
for (let index = 0; index < randomArray.length - 1; index += 1) {
  console.log(randomArray[index] + randomArray[index + 1]);
}

// Задание 11
function getSquaredArray(numbers) {
  return numbers.map((number) => number ** 2);
}
console.log(getSquaredArray([1, 2, 3]));

// Задание 12
function getWordLengths(words) {
  return words.map((word) => word.length);
}
console.log(getWordLengths(["слово", "длина", "массив"]));

// Задание 13
function getNegativeArray(numbers) {
  return numbers.filter((number) => number < 0);
}
console.log(getNegativeArray([1, -2, 3, -4, 5]));

// Задание 14
const sourceArray = [];
for (let index = 0; index < 10; index += 1) {
  sourceArray.push(Math.floor(Math.random() * 11));
}
const evenArray = sourceArray.filter((number) => number % 2 === 0);
console.log(sourceArray);
console.log(evenArray);

// Задание 15
const averageArray = [];
for (let index = 0; index < 6; index += 1) {
  averageArray.push(Math.floor(Math.random() * 10) + 1);
}
const average = averageArray.reduce((sum, number) => sum + number, 0) / averageArray.length;
console.log(averageArray);
console.log(average);
