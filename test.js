Q1)
SyntaxError: Function statements require a function name;

Q2)
output:undefined
Harsh

fn() is a normal function call
obj.getName() is a method call

Q3)
for (var i = 0; i < 5; i++) {
    setTimeout(function(x) {
        console.log(x);
    }, 100, i);
}

Q4)

Object.freeze(user) makes the object read-only user.name = "Harsh" has no effect  so console.log(user.name) prints "John"

Q5)
[] == false → true
== performs type coercion.
[] → "" → 0
false → 0
0 == 0 → true
[] === false → false
=== checks both value and type.
[] is an object, false is a boolean.
Different types → false
null == undefined → true
With ==, null and undefined are considered equal.
null === undefined → false
=== checks type as well.
null and undefined are different types, so false.

Section 2

1)function removeDuplicates(str) {
    let result = "";
    for (let char of str) {
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
}

console.log(removeDuplicates("programming"));

2)

Array.prototype.myMap = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (i in this) {
            result.push(callback(this[i], i, this));
        }
    }
    return result;
};

3)Array.prototype.myMap = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (i in this) {
            result.push(callback(this[i], i, this));
        }
    }
    return result;
};

4)
function flattenArray(arr) {
    let result = [];
    for (let item of arr) {
        if (Array.isArray(item)) {
            result = result.concat(flattenArray(item));
        } else {
            result.push(item);
        }
    }
    return result;
}

console.log(flattenArray([1, [2, [3, [4, [5]]]]]));

5)

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    const clonedObj = {};
    for (let key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            clonedObj[key] = deepClone(obj[key]);
        }
    }
    return clonedObj;
}

Section 3
1)
console.log("Start") executes synchronously and prints "Start".

setTimeout is scheduled with a delay of 0ms. Its callback is placed into the Task Queue (Macrotask Queue).

Promise.resolve().then(...) creates a resolved promise. Its .then() callback is placed into the Microtask Queue.

console.log("End") executes synchronously and prints "End".

The Call Stack is now empty. The Event Loop checks the Microtask Queue first before processing any macrotasks, so the Promise callback executes and prints "Promise".

Once the Microtask Queue is cleared, the Event Loop processes the Task Queue (Macrotask Queue), executing the setTimeout callback which prints "Timeout".

2)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
    await delay(3000);
    console.log("Done");
})();

3)

function myPromiseAll(promises) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(promises)) {
            return reject(new TypeError("Argument must be an array"));
        }

        const results = [];
        let completedCount = 0;

        if (promises.length === 0) {
            return resolve(results);
        }

        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(value => {
                    results[index] = value;
                    completedCount++;
                    if (completedCount === promises.length) {
                        resolve(results);
                    }
                })
                .catch(reject);
        });
    });
}

4)Promise.all([fetchUsers(), fetchPosts(), fetchComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users);
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    })
    .catch(error => {
        console.error("Error fetching data:", error);
    });

Section 4

1)

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <title>Todo App</title>
    <style>
        body { font-family: sans-serif; max-width: 500px; margin: 30px auto; padding: 0 15px; }
        .completed { text-decoration: line-through; opacity: 0.6; }
        li { display: flex; align-items: center; justify-content: space-between; margin: 8px 0; }
        .actions { display: flex; gap: 5px; }
        .controls { margin-top: 15px; display: flex; gap: 10px; flex-wrap: wrap; }
    </style>
</head>
<body>

    <h2>Todo App</h2>

    <div>
        <input type="text" id="taskInput" placeholder="Add a new task..." />
        <button id="addBtn">Add</button>
    </div>

    <div style="margin-top: 10px;">
        <input type="text" id="searchInput" placeholder="Search tasks..." />
    </div>

    <ul id="taskList"></ul>

    <p>Remaining Tasks: <span id="remainingCount">0</span></p>

    <div class="controls">
        <button id="filterAll">All</button>
        <button id="filterPending">Pending</button>
        <button id="filterCompleted">Completed</button>
        <button id="clearCompleted">Clear Completed</button>
    </div>

    <script>
        let todos = JSON.parse(localStorage.getItem("todos")) || [];
        let currentFilter = "all";

        const taskInput = document.getElementById("taskInput");
        const addBtn = document.getElementById("addBtn");
        const searchInput = document.getElementById("searchInput");
        const taskList = document.getElementById("taskList");
        const remainingCount = document.getElementById("remainingCount");

        function saveAndRender() {
            localStorage.setItem("todos", JSON.stringify(todos));
            render();
        }

        function render() {
            taskList.innerHTML = "";
            const searchQuery = searchInput.value.toLowerCase();

            const filteredTodos = todos.filter(todo => {
                const matchesSearch = todo.text.toLowerCase().includes(searchQuery);
                if (currentFilter === "completed") return matchesSearch && todo.completed;
                if (currentFilter === "pending") return matchesSearch && !todo.completed;
                return matchesSearch;
            });

            filteredTodos.forEach(todo => {
                const li = document.createElement("li");

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = todo.completed;
                checkbox.onchange = () => toggleTask(todo.id);

                const span = document.createElement("span");
                span.textContent = todo.text;
                if (todo.completed) span.classList.add("completed");

                const actionsDiv = document.createElement("div");
                actionsDiv.className = "actions";

                const editBtn = document.createElement("button");
                editBtn.textContent = "Edit";
                editBtn.onclick = () => editTask(todo.id);

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.onclick = () => deleteTask(todo.id);

                actionsDiv.append(editBtn, deleteBtn);
                li.append(checkbox, span, actionsDiv);
                taskList.appendChild(li);
            });

            const pending = todos.filter(t => !t.completed).length;
            remainingCount.textContent = pending;
        }

        addBtn.onclick = () => {
            const text = taskInput.value.trim();
            if (text) {
                todos.push({ id: Date.now(), text, completed: false });
                taskInput.value = "";
                saveAndRender();
            }
        };

        function toggleTask(id) {
            todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
            saveAndRender();
        }

        function editTask(id) {
            const todo = todos.find(t => t.id === id);
            const newText = prompt("Edit task:", todo.text);
            if (newText !== null && newText.trim() !== "") {
                todo.text = newText.trim();
                saveAndRender();
            }
        }

        function deleteTask(id) {
            todos = todos.filter(t => t.id !== id);
            saveAndRender();
        }

        document.getElementById("filterAll").onclick = () => { currentFilter = "all"; render(); };
        document.getElementById("filterPending").onclick = () => { currentFilter = "pending"; render(); };
        document.getElementById("filterCompleted").onclick = () => { currentFilter = "completed"; render(); };
        document.getElementById("clearCompleted").onclick = () => {
            todos = todos.filter(t => !t.completed);
            saveAndRender();
        };

        searchInput.oninput = () => render();

        render();
    </script>
</body>
</html>


Section 5

1)
const users = [
    { name: "John", age: 20 },
    { name: "Alice", age: 18 },
    { name: "Bob", age: 25 }
];

const result = users
    .filter(user => user.age > 18)
    .map(user => ({ name: user.name }));

console.log(result);

Section 6

1)


function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

2)

function throttle(fn, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => {
                inThrottle = false;
            }, limit);
        }
    };
}

3)

class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }

    emit(event, ...args) {
        if (this.events[event]) {
            this.events[event].forEach(listener => listener(...args));
        }
    }

    off(event, listenerToRemove) {
        if (!this.events[event]) return;
        this.events[event] = this.events[event].filter(
            listener => listener !== listenerToRemove
        );
    }

    once(event, listener) {
        const wrapper = (...args) => {
            listener(...args);
            this.off(event, wrapper);
        };
        this.on(event, wrapper);
    }
}

4)
function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

5)
function groupBy(array, key) {
    return array.reduce((accumulator, currentItem) => {
        const groupKey = currentItem[key];
        if (!accumulator[groupKey]) {
            accumulator[groupKey] = [];
        }
        accumulator[groupKey].push(currentItem);
        return accumulator;
    }, {});
}

const data = [
    { name: "A", age: 20 },
    { name: "B", age: 20 },
    { name: "C", age: 21 }
];

console.log(groupBy(data, "age"));


