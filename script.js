let tasksData={};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];

let dragElement = null;

if(localStorage.getItem("task")){
  const data=JSON.parse(localStorage.getItem("tasks"));

  for(const col in data){

    const column=document.querySelector(`#${col}`);

    data[col].forEach(task=>{

      const div=document.createElement("div");

      div.classList.add("task")
      div.setAttribute("draggable","true")

      div.innerHTML = `
                  <h2>${taskTitle}</h2>
                  <p>${taskDesc}</P>
                  <button>Delete</button>
                  `
  column.appendChild(div);
  div.addEventListener("dragstart",(e)=>{
    dragElement=div;
    
  })
    })
  }
}

const tasks = document.querySelectorAll(".task");

tasks.forEach((task) => {
  task.addEventListener("dragstart", (e) => {
    dragElement = task;
  });
});

// update count

function updateCount() {
  const columns = document.querySelectorAll(".task-column");

  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    count.innerText = tasks.length;
  });
   document.querySelector("#task-title-input").value = "";
  document.querySelector("#task-desc-input").value = "";
}

// drag and drop function

function addDragEventOnColumn(column) {

  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    updateCount();
  });
}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".bg");
const modal = document.querySelector(".modal");
const addTaskButon = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => {
  modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskButon.addEventListener("click", () => {
  const taskTitle = document.querySelector("#task-title-input").value;
  const taskDesc = document.querySelector("#task-desc-input").value;
  

  // validation
  if (taskTitle.trim() === "") {
    alert("Task title is required");
    return;
  }

  if (taskDesc.trim() === "") {
    alert("Description is required");
    return;
  }

  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `<h2>${taskTitle}</h2>
                  <p>${taskDesc}</P>
                  <button>Delete</button>
                  `;
  todo.appendChild(div);

  updateCount();


  columns.forEach(col=>{
    const tasks=col.querySelectorAll(".task");
    const count=col.querySelector(".right");
    tasksData[col.id]=Array.from(tasks).map(t=>{
      return{
        title:t.querySelector("h2").innerText,
        desc:t.querySelector("p").innerText
      }
    })
    localStorage.setItem("tasks",JSON.stringify(tasksData));
  })




  div.addEventListener("dragstart", (e) => {
    dragElement = div;
  });

  modal.classList.remove("active");
});

// div.querySelector(".delete-btn").addEventListener("click",()=>{
//     div.remove();
//     updateCount();
//     saveTasks();
//   });