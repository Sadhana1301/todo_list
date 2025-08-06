const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const task = todoInput.value.trim();
    if (task !== "") {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task;
        span.addEventListener("click", () => {
            if (!span.textContent.includes("(Completed)")) {
                span.textContent += " (Completed)";
            }
        });


        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");

        removeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(removeBtn);
        todoList.appendChild(li);

        todoInput.value = "";
    }
});
