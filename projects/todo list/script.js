const copyBtn = document.querySelector('#copy-button');

// Function to copy the list
async function copyList() {
    if (todos.length === 0) {
        alert("List is empty!");
        return;
    }

    // 1. Join array items into a single string with new lines
    // We add a number and a bullet point for formatting
    const listText = todos.map((task, index) => `${index + 1}. ${task}`).join('\n');

    try {
        // 2. Use the Clipboard API
        await navigator.clipboard.writeText(listText);

        // 3. Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Copied! ✓";
        copyBtn.style.background = "#059669";

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = "#10b981";
        }, 2000);

    } catch (err) {
        console.error('Failed to copy: ', err);
    }
}

copyBtn.addEventListener('click', copyList);



const input = document.querySelector('#todo-input');
const addBtn = document.querySelector('#add-button');
const list = document.querySelector('#todo-list');

// 1. Array to hold data (State Management)
let todos = JSON.parse(localStorage.getItem('myTodos')) || [];

// 2. Render Function (Advanced UI updating)
function render() {
    list.innerHTML = todos.map((todo, index) => `
                <div class="todo-item">
                    <span>${todo}</span>
                    <div class="actions">
                        <button class="btn-icon edit-btn" onclick="editTodo(${index})">Edit</button>
                        <button class="btn-icon del-btn" onclick="deleteTodo(${index})">Delete</button>
                    </div>
                </div>
            `).join('');

    // Save to LocalStorage so data persists on refresh
    localStorage.setItem('myTodos', JSON.stringify(todos));
}

// 3. Logic Functions
function add() {
    const text = input.value.trim();
    if (text) {
        todos.push(text);
        input.value = '';
        render();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    render();
}

function editTodo(index) {
    const newText = prompt('Update task:', todos[index]);
    if (newText !== null && newText.trim() !== '') {
        todos[index] = newText.trim();
        render();
    }
}
const clearBtn = document.querySelector('#clear-button');
function clearAll() {
    if (todos.length === 0) {
        alert("Nothing to delete!");
        return;
    }
    const confirmDelete = confirm("Are you sure you want to delete ALL tasks? This cannot be undone.");

    if (confirmDelete) {
        // Clear the array
        todos = [];
        // Update the UI and LocalStorage
        render();
    }
}

clearBtn.addEventListener('click', clearAll);

// 4. Event Listeners
addBtn.addEventListener('click', add);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') add();
});

// Initial load
render();