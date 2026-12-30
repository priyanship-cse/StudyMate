let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const date = document.getElementById("taskDate");
const priority = document.getElementById("taskPriority");
const list = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let info = document.createElement("div");
        info.className = "task-info";

        let name = document.createElement("span");
        name.textContent = task.name;
        if (task.completed) name.classList.add("completed");

        let due = document.createElement("small");
        due.textContent = "Due: " + task.date;

        let p = document.createElement("span");
        p.textContent = "Priority: " + (task.priority || "Medium");
        p.className = "priority " + (task.priority || "Medium").toLowerCase();

        info.append(name, document.createElement("br"), due,
                    document.createElement("br"), p);

        let complete = document.createElement("button");
        complete.textContent = task.completed ? "Undo" : "Done";

        complete.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "deleteBtn";

        del.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.append(info, complete, del);
        list.appendChild(li);
    });

    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent =
        tasks.filter(t => t.completed).length;
    document.getElementById("pendingTasks").textContent =
        tasks.filter(t => !t.completed).length;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    tasks.push({
        name: input.value.trim(),
        date: date.value,
        priority: priority.value,
        completed: false
    });

    saveTasks();
    renderTasks();
    form.reset();
});

renderTasks();

// Dark Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark")
        ? "☀️ Light Mode" : "🌙 Dark Mode";
};

// Pomodoro Timer
let seconds = 1500;
let interval = null;
const display = document.getElementById("timerDisplay");

function updateTimer() {
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;
    display.textContent =
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0");
}

document.getElementById("startBtn").onclick = () => {
    if (interval) return;
    interval = setInterval(() => {
        if (seconds > 0) {
            seconds--;
            updateTimer();
        } else {
            clearInterval(interval);
            interval = null;
            alert("Great! Study session completed.");
        }
    }, 1000);
};

document.getElementById("pauseBtn").onclick = () => {
    clearInterval(interval);
    interval = null;
};

document.getElementById("resetBtn").onclick = () => {
    clearInterval(interval);
    interval = null;
    seconds = 1500;
    updateTimer();
};

updateTimer();
