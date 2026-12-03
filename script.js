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
    const first = Math.ceil(Math.random() * 10);
    const second = Math.ceil(Math.random() * 10);
    const answer = prompt(`${first} + ${second} = ?`);
    if (answer !== null) alert(Number(answer) === first + second ? "Верно!" : "Неверно.");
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
    const answer = prompt("Сколько будет 2 + 2 × 2?");
    if (answer !== null) alert(Number(answer) === 6 ? "Правильно!" : "Неверно. Ответ: 6.");
  },

  colors() {
    const color = `#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0")}`;
    alert(`Твой случайный цвет: ${color}`);
  },
};

document.querySelectorAll("[data-game]").forEach((button) => {
  button.addEventListener("click", () => gameActions[button.dataset.game]());
});
