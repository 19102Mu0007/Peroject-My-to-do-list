const addButton = document.getElementById("add-button");
const todoInput = document.getElementById("todo-entry-box");
const todoList = document.getElementById("todo-list");

// -------------------------
// Tambah item baru
// -------------------------
function addTodoItem(text, completed = false) {
    if (text.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = text;

    // kalau double klik → tandai selesai
    li.ondblclick = function () {
        li.classList.toggle("completed");
        saveList(); // update setelah ada perubahan
    };

    if (completed) {
        li.classList.add("completed");
    }

    todoList.appendChild(li);
    todoInput.value = "";
    saveList(); // simpan list setiap ada tambahan
}

// -------------------------
// Clear Completed
// -------------------------
function clearCompletedToDoItems() {
    const items = document.querySelectorAll("#todo-list li.completed");
    items.forEach(item => item.remove());
    saveList();
}

// -------------------------
// Empty List
// -------------------------
function emptyList() {
    todoList.innerHTML = "";
    saveList();
}

// -------------------------
// Save List ke localStorage
// -------------------------
function saveList() {
    const items = [];
    document.querySelectorAll("#todo-list li").forEach(li => {
        items.push({
            text: li.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("todoList", JSON.stringify(items));
}

// -------------------------
// Load List dari localStorage
// -------------------------
function loadList() {
    const data = localStorage.getItem("todoList");
    if (data) {
        const items = JSON.parse(data);
        items.forEach(item => addTodoItem(item.text, item.completed));
    }
}

// -------------------------
// Event Listener
// -------------------------
addButton.addEventListener("click", function (e) {
    e.preventDefault();
    addTodoItem(todoInput.value);
});

todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        addTodoItem(todoInput.value);
    }
});

document.getElementById("clear-completed-button")
    .addEventListener("click", clearCompletedToDoItems);

document.getElementById("empty-button")
    .addEventListener("click", emptyList);

document.getElementById("save-button")
    .addEventListener("click", saveList);

// -------------------------
// Load otomatis saat halaman dibuka
// -------------------------
loadList();
