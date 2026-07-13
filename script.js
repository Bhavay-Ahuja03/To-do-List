let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

function addTask(){

if(input.value === ""){
alert("Please enter a task");
return;
}

let li = document.createElement("li");

let span = document.createElement("span");
span.innerText = input.value;

span.onclick = function(){
span.classList.toggle("completed");
}

let btn = document.createElement("button");
btn.innerText = "Delete";

btn.onclick = function(){
li.remove();
}

li.appendChild(span);
li.appendChild(btn);

list.appendChild(li);

input.value="";
}