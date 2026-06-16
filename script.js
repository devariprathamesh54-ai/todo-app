const taskInput=document.getElementById("taskInput");

const addBtn=document.getElementById("addBtn");

const taskList=document.getElementById("taskList");

const filterButtons=document.querySelectorAll("[data-filter]");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

let currentFilter="all";

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function renderTasks(){

taskList.innerHTML="";

let filtered=tasks.filter(task=>{

if(currentFilter==="active")
return !task.completed;

if(currentFilter==="completed")
return task.completed;

return true;

});

filtered.forEach(task=>{

const li=document.createElement("li");

if(task.completed){

li.classList.add("completed");

}

const span=document.createElement("span");

span.textContent=task.text;

span.onclick=()=>{

task.completed=!task.completed;

saveTasks();

renderTasks();

};

const buttons=document.createElement("div");

buttons.className="task-buttons";

const edit=document.createElement("button");

edit.textContent="Edit";

edit.onclick=()=>{

let value=prompt(
"Edit Task",
task.text
);

if(value){

task.text=value;

saveTasks();

renderTasks();

}

};

const del=document.createElement("button");

del.textContent="Delete";

del.onclick=()=>{

tasks=tasks.filter(
t=>t.id!==task.id
);

saveTasks();

renderTasks();

};

buttons.appendChild(edit);

buttons.appendChild(del);

li.appendChild(span);

li.appendChild(buttons);

taskList.appendChild(li);

});

}

addBtn.onclick=()=>{

let text=taskInput.value.trim();

if(text==="") return;

tasks.push({

id:Date.now(),

text:text,

completed:false

});

taskInput.value="";

saveTasks();

renderTasks();

};

filterButtons.forEach(btn=>{

btn.onclick=()=>{

currentFilter=btn.dataset.filter;

renderTasks();

};

});

renderTasks();