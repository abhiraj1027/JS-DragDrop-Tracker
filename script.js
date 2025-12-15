let tasksData ={}

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];
const tasks = document.querySelectorAll(".task");

let dragElem = null;

if(localStorage.getItem(tasks)){
    const data = JSON.parse(localStorage.getItem("tasks"));
    for(const col in data){
        const column = document.querySelector(`#${col}`);
        data[col].forEach((task) => {
            const div = document.createElement("div");
            div.classList.add("task");
            div.setAttribute("draggable", "true");
            div.innerHTML = `<h2>${task.title}</h2>
                              <p>${task.desc}</p>
                              <button>delete</button>
                              `
            column.appendChild(div);
            div.addEventListener("drag", (e) => {
                dragElem = div;
            })
        })
        
    }
}


tasks.forEach((task) => {
    task.addEventListener("drag", (e) => {
        // console.log("dragging",e);
        dragElem = task;
    })
})

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over")
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over")
    })
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragElem);
        column.classList.remove("hover-over")


        

        columns.forEach((col) => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".heading-right")

            tasksData[col.id] = Array.from(tasks).map(t =>{
                return {
                    title: t.querySelector("h2").innerText,
                    description: t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(tasksData))
            count.textContent = tasks.length;
        })


    })
}
addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalButton = document.querySelector("#togle-modal");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".bg");

const addTaskButton = document.querySelector(".add-task-button");

bg.addEventListener("click", (e) => {
    modal.classList.remove("active");
})

toggleModalButton.addEventListener("click", (e) => {
    modal.classList.toggle("active");
})

addTaskButton.addEventListener("click", (e) => {
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-dec-input").value;

    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `<h2>${taskTitle}</h2>
                      <p>${taskDesc}</p>
                      <button>delete</button>
                      `

    // const template = `<div draggable="true" class="task">
    //                     <h2>${taskTitle}</h2>
    //                     <p>${taskDesc}</p>
    //                     <button>delete</button>
    //                   </div>`

    div.addEventListener("drag", (e) => {
        dragElem = div;
    })

    todo.appendChild(div);
    modal.classList.remove("active");
})