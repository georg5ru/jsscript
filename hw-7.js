// Задание 1
const people = [
  { name: "Глеб", age: 29 },
  { name: "Анна", age: 17 },
  { name: "Олег", age: 7 },
  { name: "Оксана", age: 47 },
];

console.log(people.sort((firstPerson, secondPerson) => firstPerson.age - secondPerson.age));

// Задание 2
function isPositive(value) {
  return value > 0;
}

function isMale(person) {
  return person.gender === "male";
}

function filter(array, ruleFunction) {
  const filteredArray = [];

  for (const item of array) {
    if (ruleFunction(item)) {
      filteredArray.push(item);
    }
  }

  return filteredArray;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleWithGender = [
  { name: "Глеб", gender: "male" },
  { name: "Анна", gender: "female" },
  { name: "Олег", gender: "male" },
  { name: "Оксана", gender: "female" },
];

console.log(filter(peopleWithGender, isMale));

// Задание 3
let elapsedSeconds = 0;
const dateInterval = setInterval(() => {
  elapsedSeconds += 3;

  if (elapsedSeconds === 30) {
    clearInterval(dateInterval);
    console.log("30 секунд прошло");
    return;
  }

  console.log(new Date());
}, 3000);

// Задание 4
(() => {
  function delayForSecond(callback) {
    setTimeout(callback, 1000);
  }

  delayForSecond(() => {
    console.log("Привет, Глеб!");
  });
})();

// Задание 5
(() => {
  function delayForSecond(callback) {
    setTimeout(() => {
      console.log("Прошла одна секунда");
      if (callback) {
        callback();
      }
    }, 1000);
  }

  function sayHi(name) {
    console.log(`Привет, ${name}!`);
  }

  delayForSecond(() => sayHi("Глеб"));
})();
