const addButton = document.querySelector("#add-button");
const input = document.querySelector("#task-input");
const list = document.querySelector("#list");
const score = document.querySelector(".score");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function updateScore() {
    let done = 0;
    todos.forEach((todo) => {
        done += todo.completed;
    })

    score.innerHTML = `${done}/${todos.length}`;
}

function render() {

    list.innerHTML = "";

    todos.forEach((todo, index) => {

        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task", "display");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        const text = document.createElement("input");
        text.type = "text";
        text.value = todo.text;
        text.disabled = true;
        text.classList.add('edit');

        const editBtn = document.createElement('button');
        const editIcon = document.createElement('img');
        editIcon.src = "edit_img.png"
        editIcon.classList.add('delete')
        editBtn.append(editIcon)

        const deleteBtn = document.createElement('button');
        const deleteIcon = document.createElement('img');
        deleteIcon.src = "delete.png";
        deleteIcon.classList.add('delete')
        deleteBtn.append(deleteIcon)

        if (todo.completed) {
            text.style.textDecoration = "line-through";
        }

        checkbox.addEventListener("change", () => {

            todos[index].completed = checkbox.checked;

            render();
            save();

        });

        editBtn.addEventListener("click", (e) => {

            
            
            let img=editBtn.childNodes[0];
            if(img.src.includes('edit_img.png')){
                img.src='correct.png';
                
                text.disabled = false;
                text.focus();
            }else{
                img.src='edit_img.png';
                todos[index].text = text.value;
                text.disabled = true;
                save();
                render();
            }
            

        });

        text.addEventListener("keydown", (e) => {

            if (e.key === "Enter") {

                todos[index].text = text.value;
                text.disabled = true;

                save();
                render();
            }

        });

        deleteBtn.addEventListener("click", () => {

            todos.splice(index, 1);

            save();
            render();

        });

        taskDiv.append(checkbox);
        taskDiv.append(text);
        taskDiv.append(editBtn);
        taskDiv.append(deleteBtn);

        list.append(taskDiv);

    });

    updateScore();
}

function addTask() {

    const task = input.value.trim();

    if (task === "") return;

    todos.push({
        text: task,
        completed: false
    });

    input.value = "";

    save();
    render();
}

addButton.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

render();