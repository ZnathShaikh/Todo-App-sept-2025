const inputItems = document.querySelector(".input-task")
const addTaskBtn = document.querySelector(".add-btn")
const taskList = document.querySelector(".task-list")

function addTask(){
    const taskText = inputItems.value.trim();

    if(taskText === ""){
        alert("please add something");
        return;
    }
    
    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    taskItem.innerHTML=taskText;

    taskList.appendChild(taskItem);

}

addTaskBtn.addEventListener("click", addTask);