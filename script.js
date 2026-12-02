const gameActions = {
  guess() {
    const secret = Math.floor(Math.random() * 100) + 1;
    let guess;

    while (guess !== secret) {
      const input = prompt("Угадай число от 1 до 100");
      if (input === null) return;

      guess = Number(input);
      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        alert("Введи целое число от 1 до 100.");
      } else if (guess !== secret) {
        alert(guess < secret ? "Загаданное число больше." : "Загаданное число меньше.");
      }
    }

    alert("Правильно! Ты угадал число.");
  },

  arithmetic() {
    const first = Math.ceil(Math.random() * 10);
    const second = Math.ceil(Math.random() * 10);
    const answer = prompt(`${first} + ${second} = ?`);
    if (answer !== null) alert(Number(answer) === first + second ? "Верно!" : "Попробуй ещё раз!");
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
    if (!options.includes(choice)) {
      alert("Введи «камень», «ножницы» или «бумага».");
      return;
    }

    const computer = options[Math.floor(Math.random() * options.length)];
    const playerWins = (choice === "камень" && computer === "ножницы")
      || (choice === "ножницы" && computer === "бумага")
      || (choice === "бумага" && computer === "камень");
    const result = choice === computer ? "Ничья!" : playerWins ? "Ты выиграл!" : "Компьютер выиграл!";
    alert(`Ты: ${choice}\nКомпьютер: ${computer}\n${result}`);
  },

  quiz() {
    const answer = prompt("Сколько будет 2 + 2 × 2?");
    if (answer !== null) alert(Number(answer) === 6 ? "Правильно!" : "Неверно. Ответ: 6.");
  },

  colors() {
    const color = `#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0")}`;
    alert(`Твой случайный цвет: ${color}`);
  },
};

document.querySelectorAll("[data-game]").forEach((button) => {
  const action = gameActions[button.dataset.game];
  if (action) button.addEventListener("click", action);
});
