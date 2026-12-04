// Задание 1
console.log("js".toUpperCase());

// Задание 2
function filterStringsByPrefix(strings, prefix) {
  const normalizedPrefix = prefix.toLowerCase();
  return strings.filter((item) => item.toLowerCase().startsWith(normalizedPrefix));
}

console.log(filterStringsByPrefix(["Кошка", "Коза", "Собака"], "ко"));

// Задание 3
const roundedNumber = 32.5884;
console.log(Math.floor(roundedNumber));
console.log(Math.ceil(roundedNumber));
console.log(Math.round(roundedNumber));

// Задание 4
const numberArray = [52, 53, 49, 77, 21, 32];
console.log(Math.min(...numberArray));
console.log(Math.max(...numberArray));

// Задание 5
function getRandomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}
console.log(getRandomNumber());

// Задание 6
function getRandomArray(lengthLimit) {
  const length = Math.floor(lengthLimit / 2);
  const result = [];

  for (let index = 0; index < length; index += 1) {
    result.push(Math.floor(Math.random() * (lengthLimit + 1)));
  }

  return result;
}
console.log(getRandomArray(10));

// Задание 7
function getRandomNumberInRange(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}
console.log(getRandomNumberInRange(1, 100));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
const futureDate = new Date(currentDate);
futureDate.setDate(currentDate.getDate() + 73);
console.log(futureDate);

// Задание 10
function formatDate(date) {
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  const weekdays = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return [
    `Дата: ${day} ${month} ${year} - это ${weekdays[date.getDay()]}.`,
    `Время: ${hours}:${minutes}:${seconds}`,
  ].join("\n");
}

console.log(formatDate(new Date()));
