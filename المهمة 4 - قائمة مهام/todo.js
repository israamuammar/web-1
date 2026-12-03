let tasks = [];
let currentFilter = "all";

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();
    if (text === "") return;

    tasks.push({ text: text, completed: false });
    input.value = "";
    showTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    showTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    showTasks();
}

function clearCompleted() {
    let newTasks = [];
    for (let i = 0; i < tasks.length; i++) {
        if (!tasks[i].completed) {
            newTasks.push(tasks[i]);
        }
    }
    tasks = newTasks;
    showTasks();
}

function filterTasks(type, btn) {
    currentFilter = type;
    let btns = document.querySelectorAll(".filter-btn");
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }
    btn.classList.add("active");
    showTasks();
}

function showTasks() {
    let list = document.getElementById("taskList");
    let emptyMsg = document.getElementById("emptyMsg");
    let countSpan = document.getElementById("count");

    list.innerHTML = "";
    let shown = 0;
    let remaining = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (!tasks[i].completed) {
            remaining++;
        }

        if (currentFilter === "active" && tasks[i].completed) continue;
        if (currentFilter === "completed" && !tasks[i].completed) continue;

        shown++;
        let li = document.createElement("li");

        let left = document.createElement("div");
        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tasks[i].completed;
        check.onclick = function () { toggleTask(i); };

        let span = document.createElement("span");
        span.textContent = " " + tasks[i].text;
        if (tasks[i].completed) {
            span.className = "done";
        }

        left.appendChild(check);
        left.appendChild(span);

        let del = document.createElement("button");
        del.textContent = "حذف";
        del.className = "del-btn";
        del.onclick = function () { deleteTask(i); };

        li.appendChild(left);
        li.appendChild(del);
        list.appendChild(li);
    }

    if (shown === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    countSpan.textContent = remaining;
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

showTasks();
