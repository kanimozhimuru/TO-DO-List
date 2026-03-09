let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

for(let i=0;i<tasks.length;i++){

let li = document.createElement("li");

if(tasks[i].done){
li.className="completed";
}

li.innerHTML = tasks[i].text +
" <button class='finish' onclick='finishTask("+i+")'>Finish</button>" +
" <button class='delete' onclick='deleteTask("+i+")'>Delete</button>";

list.appendChild(li);
}

}

function addTask(){

let input = document.getElementById("taskInput");

if(input.value==="") 
    alert("you need to enter something");
else
tasks.push({
text:input.value,
done:false
});

input.value="";
save();
showTasks();

}

function finishTask(i){

tasks[i].done=true;

save();
showTasks();

}

function deleteTask(i){

tasks.splice(i,1);

save();
showTasks();

}

showTasks();