constAPi_KEY="Your APi_KEY://"
const taskInput = document.getElementById("taskinput");
const addBTN = document.getElementById("addbutton");
const taskList = document.getElementById("tasklist");

document.addEventListener("DOMContentLoader",loadTasks());
addBTN.addEventListener("click",addTask);
taskInput.addEventListener("keypress",(e)=>{
    if(e.key=="Enter")addTask();
});

function addTask(){
    const  taskText = taskInput.value.trim();
    if(taskText === "") return;
    const task ={
        id:Date.now(),
        text:taskText,
        complited : false,};
        createTaskElement(task);
        saveTaskToStorage(task);
        taskInput.value = "";
}

function createTaskElement(task){
    const li = document.createElement('li');
    li.className = "task";
    li.dataset.id = task.id;
    li.innerHTML = `
   <input Type = "checkbox"${task.complited ? 'checked': ''}>
    <span>${task.text}</button>
    <button>Видалити</button>
    `;
    console.log(li);

    li.querySelector('input[type = "checkbox"]').addEventListener('change',
        function(){
            task.complited = this.checked;
        li.querySelector('span').classList.toggle('complited',task.complited) ;
        updateTaskInStorage(task);}
    );

    li.querySelector('button').addEventListener('click',() => {
        li.remove();
        removeTaskFromStorage(task.id);
    });
    if(task.compleated){
        li.querySelector('span').classList.add('complited');
    }
    taskList.appendChild(li);
}


function saveTaskToStorage(task){
    const tasks = getTasksFromStorage();
    tasks.push(task)
    console.log(tasks)
    localStorage.setItem('tasks',JSON.stringify(tasks));
}

function updateTaskInStorage(updatedTask){
    const tasks = getTasksFromStorage();
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1){
        tasks[index] = updatedTask;
        localStorage.setItem('tasks',JSON.stringify(tasks));
    }
} 

function removeTaskFromStorage(id){
    const tasks = getTasksFromStorage();
    const filtered = tasks.filter(t => t.id !==id);
    localStorage.setItem('tasks',JSON.stringify(filtered));
}


function getTasksFromStorage(){
    const tasks = localStorage.getItem('tasks')
    return tasks ? JSON.parse(tasks):[];
}

function loadTasks(){
    const tasks = getTasksFromStorage();
    tasks.forEach(createTaskElement);
}






































































































































































































































































































