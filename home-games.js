const gameActions = {
  guess() {
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    let guess;

    while (guess !== secretNumber) {
      const answer = prompt("Угадай число от 1 до 100.");
      if (answer === null) return;

      guess = Number(answer);
      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        alert("Введи целое число от 1 до 100.");
      } else if (guess !== secretNumber) {
        alert(guess < secretNumber ? "Загаданное число больше." : "Загаданное число меньше.");
      }
    }

    alert("Правильно! Ты угадал число.");
  },

  arithmetic() {
    const operations = ["+", "-", "*", "/"];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let first = Math.floor(Math.random() * 10) + 1;
    let second = Math.floor(Math.random() * 10) + 1;

    if (operation === "-" && second > first) {
      [first, second] = [second, first];
    }
    if (operation === "/") {
      first *= second;
    }

    let result;
    if (operation === "+") result = first + second;
    if (operation === "-") result = first - second;
    if (operation === "*") result = first * second;
    if (operation === "/") result = first / second;

    const answer = prompt(`Реши пример: ${first} ${operation} ${second} = ?`);
    if (answer === null) return;
    alert(Number(answer) === result ? "Верно!" : `Неверно. Правильный ответ: ${result}.`);
  },

  reverse() {
    const text = prompt("Введи текст, который нужно перевернуть.");
    if (text !== null) alert(Array.from(text).reverse().join(""));
  },

  rps() {
    const choices = ["камень", "ножницы", "бумага"];
    const playerChoice = prompt("Выбери: камень, ножницы или бумага.");
    if (playerChoice === null) return;

    const player = playerChoice.trim().toLowerCase();
    if (!choices.includes(player)) {
      alert("Введи «камень», «ножницы» или «бумага».");
      return;
    }

    const computer = choices[Math.floor(Math.random() * choices.length)];
    const beats = { камень: "ножницы", ножницы: "бумага", бумага: "камень" };
    const result = player === computer
      ? "Ничья!"
      : beats[player] === computer ? "Ты выиграл!" : "Компьютер выиграл!";
    alert(`Ты выбрал: ${player}. Компьютер выбрал: ${computer}. ${result}`);
  },

  quiz() {
    const questions = [
      { question: "Какого цвета небо?", options: ["1. Красный", "2. Синий", "3. Зелёный"], correct: 2 },
      { question: "Сколько дней в неделе?", options: ["1. Шесть", "2. Семь", "3. Восемь"], correct: 2 },
      { question: "Сколько пальцев на одной руке?", options: ["1. Четыре", "2. Пять", "3. Шесть"], correct: 2 },
    ];
    let correctAnswers = 0;

    for (const item of questions) {
      const answer = prompt(`${item.question}\n${item.options.join("\n")}`);
      if (answer === null) {
        alert("Викторина отменена.");
        return;
      }
      if (Number(answer) === item.correct) correctAnswers += 1;
    }

    alert(`Викторина завершена. Правильных ответов: ${correctAnswers} из ${questions.length}.`);
  },

  colors() {
    const color = `#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0")}`;
    document.querySelector(".welcome").style.backgroundColor = color;
    alert(`Цвет фона изменён на ${color}.`);
  },
};

document.querySelectorAll("[data-game]").forEach((button) => {
  button.addEventListener("click", () => gameActions[button.dataset.game]());
});
