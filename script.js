const gameActions = {
  guess() {
    const number = Math.floor(Math.random() * 100) + 1;

    while (true) {
      const input = prompt("Угадай число от 1 до 100.");
      if (input === null) return;

      const guess = Number(input);
      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        alert("Введи целое число от 1 до 100.");
      } else if (guess === number) {
        alert("Угадал!");
        return;
      } else {
        alert(guess < number ? "Загаданное число больше. Попробуй ещё раз." : "Загаданное число меньше. Попробуй ещё раз.");
      }
    }
  },

  arithmetic() {
    const operations = ["+", "−", "×", "÷"];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let first;
    let second;
    let result;

    switch (operation) {
      case "+":
        first = Math.floor(Math.random() * 20) + 1;
        second = Math.floor(Math.random() * 20) + 1;
        result = first + second;
        break;
      case "−":
        first = Math.floor(Math.random() * 20) + 1;
        second = Math.floor(Math.random() * 20) + 1;
        if (second > first) [first, second] = [second, first];
        result = first - second;
        break;
      case "×":
        first = Math.floor(Math.random() * 12) + 1;
        second = Math.floor(Math.random() * 12) + 1;
        result = first * second;
        break;
      default:
        second = Math.floor(Math.random() * 12) + 1;
        result = Math.floor(Math.random() * 12) + 1;
        first = second * result;
    }

    const answer = prompt(`${first} ${operation} ${second} = ?`);
    if (answer !== null) {
      alert(Number(answer) === result ? "Верно!" : `Неверно. Ответ: ${result}.`);
    }
  },

  reverse() {
    const text = prompt("Введи текст, который нужно перевернуть.");
    if (text !== null) alert(Array.from(text).reverse().join(""));
  },

  rps() {
    const options = ["камень", "ножницы", "бумага"];
    const player = prompt("Выбери: камень, ножницы или бумага.");
    if (player === null) return;

    const choice = player.trim().toLowerCase();
    if (!options.includes(choice)) return alert("Введи камень, ножницы или бумагу.");

    const computer = options[Math.floor(Math.random() * options.length)];
    const winsAgainst = { камень: "ножницы", ножницы: "бумага", бумага: "камень" };
    alert(choice === computer ? "Ничья!" : winsAgainst[choice] === computer ? "Ты выиграл!" : "Ты проиграл!");
  },

  quiz() {
    const questions = [
      { question: "Сколько будет 2 + 2?", options: ["3", "4", "5"], answer: "4" },
      { question: "Какого цвета трава?", options: ["Синяя", "Зелёная", "Красная"], answer: "Зелёная" },
      { question: "Сколько дней в неделе?", options: ["5", "6", "7"], answer: "7" },
    ];
    let score = 0;

    for (const [index, item] of questions.entries()) {
      const options = item.options.map((option, optionIndex) => `${optionIndex + 1}. ${option}`).join("\n");
      const answer = prompt(`Вопрос ${index + 1} из ${questions.length}\n${item.question}\n${options}\n\nВведи номер ответа.`);
      if (answer === null) return;
      if (item.options[Number(answer) - 1] === item.answer) score += 1;
    }

    alert(`Викторина завершена! Правильных ответов: ${score} из ${questions.length}.`);
  },

  colors() {
    const color = `#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0")}`;
    document.body.style.backgroundColor = color;
    alert(`Цвет фона изменён: ${color}`);
  },
};

document.querySelectorAll("[data-game]").forEach((button) => {
  button.addEventListener("click", () => gameActions[button.dataset.game]());
});
