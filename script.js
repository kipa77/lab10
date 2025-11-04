
  let userName = prompt("Введіть ваше ім'я:");
  if (!userName || userName.trim() === "") userName = "User";
  document.getElementById("userName").textContent = userName;

  const fruits = [
    "apple.png",
    "grapes.png",
    "seven.png",
    "plum.png",
    "win.png",
    "lemon.png"
  ];

  const cells = document.querySelectorAll(".cell");
  const message = document.getElementById("message");
  const attempt = document.getElementById("attempt");
  const generateBtn = document.getElementById("generate");
  const restartBtn = document.getElementById("restart");

  let round = 1;
  let win = false;


function generateSlots() {
  if (round > 3) return;

  let columns = [[], [], []];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let index = Math.floor(Math.random() * fruits.length);
      columns[j][i] = fruits[index]; 
    }
  }



  cells.forEach((cell, idx) => {
    cell.classList.add("spin");
    setTimeout(() => cell.classList.remove("spin"), 800 + idx * 100);
  });


  let index = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const img = document.createElement("img");
      img.src = columns[j][i];
      cells[index].innerHTML = "";
      cells[index].appendChild(img);
      cells[index].style.backgroundColor = "#222";
      index++;
    }
  }

const middleRow = [columns[0][1], columns[1][1], columns[2][1]];

if (middleRow.every(f => f === middleRow[0])) {
  win = true;
  // Підсвічуємо лише середній рядок
  for (let j = 3; j < 6; j++) {
    cells[j].style.backgroundColor = "limegreen";
  }
}


 
  setTimeout(() => {
    if (win) {
      message.textContent = `${userName} виграв гру! `;
      message.style.color = "lime";
      alert(`${userName} виграв гру! `);
      generateBtn.style.display = "none";
      restartBtn.style.display = "inline-block";
      return;
    }

    round++;
    attempt.textContent = `Спроба ${round <= 3 ? round : 3} з 3`;

    if (round > 3 && !win) {
      message.textContent = "Нажаль, ви програли ";
      message.style.color = "red";
      alert("Гра завершена! Ви програли ");
      generateBtn.style.display = "none";
      restartBtn.style.display = "inline-block";
    }
  }, 1000); 
}


  function restartGame() {
    round = 1;
    win = false;
    attempt.textContent = "Спроба 1 з 3";
    message.textContent = "";
    message.style.color = "white";
    generateBtn.style.display = "inline-block";
    restartBtn.style.display = "none";

    cells.forEach((cell) => {
      cell.innerHTML = "";
      cell.style.backgroundColor = "#222";
    });
  }

  generateBtn.addEventListener("click", generateSlots);
  restartBtn.addEventListener("click", restartGame);