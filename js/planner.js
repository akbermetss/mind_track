const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");

let currentDate = new Date();
let tasks = JSON.parse(localStorage.getItem("plannerTasks")) || {};

function saveTasks() {
  localStorage.setItem("plannerTasks", JSON.stringify(tasks));
}

function renderCalendar() {
  calendar.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  monthYear.textContent = currentDate.toLocaleString("en", {
    month: "long",
    year: "numeric"
  });

  const firstDay = new Date(year, month, 1).getDay() || 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 1; i < firstDay; i++) {
    calendar.innerHTML += `<div></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${month}-${day}`;
    const dayEl = document.createElement("div");
    dayEl.className = "day";

    const today = new Date();
    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      dayEl.classList.add("today");
    }

    dayEl.innerHTML = `<div class="day-number">${day}</div>`;

    if (tasks[dateKey]) {
  tasks[dateKey].forEach((task, index) => {
    const taskEl = document.createElement("div");
    taskEl.className = "task";

    const text = document.createElement("span");
    text.textContent = task;

    const remove = document.createElement("span");
    remove.textContent = "✕";
    remove.className = "remove-task";

    remove.addEventListener("click", (e) => {
      e.stopPropagation(); // чтобы не срабатывало добавление задачи
      tasks[dateKey].splice(index, 1);

      if (tasks[dateKey].length === 0) {
        delete tasks[dateKey];
      }

      saveTasks();
      renderCalendar();
    });

    taskEl.appendChild(text);
    taskEl.appendChild(remove);
    dayEl.appendChild(taskEl);
  });
}

    dayEl.addEventListener("click", () => {
      const task = prompt("Time & task:");
      if (!task) return;

      if (!tasks[dateKey]) tasks[dateKey] = [];
      tasks[dateKey].push(task);
      saveTasks();
      renderCalendar();
    });

    calendar.appendChild(dayEl);
  }
}

document.getElementById("prev").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

document.getElementById("next").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

renderCalendar();

const timeDisplay = document.querySelector(".focus-time");
const minInput = document.querySelector(".focus-inputs input:nth-child(1)");
const secInput = document.querySelector(".focus-inputs input:nth-child(2)");
const startBtn = document.querySelector(".focus-buttons button:nth-child(1)");
const resetBtn = document.querySelector(".focus-buttons button:nth-child(2)");

let totalSeconds = 25 * 60;
let interval = null;
let isRunning = false;

function updateDisplay() {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  timeDisplay.textContent = `${minutes}:${seconds}`;
}

function setTimeFromInputs() {
  const min = parseInt(minInput.value) || 0;
  const sec = parseInt(secInput.value) || 0;
  totalSeconds = min * 60 + sec;
  updateDisplay();
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    if (totalSeconds <= 0) setTimeFromInputs();

    interval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        updateDisplay();
      } else {
        clearInterval(interval);
        isRunning = false;
        startBtn.textContent = "Start";
      }
    }, 1000);

    isRunning = true;
    startBtn.textContent = "Pause";
  } else {
    clearInterval(interval);
    isRunning = false;
    startBtn.textContent = "Start";
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  isRunning = false;
  startBtn.textContent = "Start";
  setTimeFromInputs();
});