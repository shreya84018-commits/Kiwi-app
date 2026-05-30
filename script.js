let dark = false;

function darkMode(){

if(!dark){

document.body.style.background="#121212";
document.body.style.color="white";

dark = true;

}else{

document.body.style.background="#ffe5ec";
document.body.style.color="black";

dark = false;

}

}

function addTask(){

let task =
document.getElementById("task").value;

if(task===""){
return;
}

let li =
document.createElement("li");

li.innerHTML =
`
<span onclick="this.style.textDecoration='line-through'">
📖 ${task}
</span>

<button onclick="this.parentElement.remove();saveTasks();updateCounter();">
🗑️
</button>
`;

document
.getElementById("list")
.appendChild(li);

document
.getElementById("task")
.value="";

saveTasks();
updateCounter();

}

function updateCounter(){

let total =
document.getElementById("list").children.length;

document.getElementById("counter").innerText =
"Tasks: " + total;

document.getElementById("progress").value =
Math.min(total * 10,100);

}

function saveTasks(){

localStorage.setItem(
"tasks",
document.getElementById("list").innerHTML
);

}

document.getElementById("list").innerHTML =
localStorage.getItem("tasks") || "";

document.getElementById("timetable").value =
localStorage.getItem("timetable") || "";

document.getElementById("timetable")
.addEventListener("input",function(){

localStorage.setItem(
"timetable",
this.value
);

});

updateCounter();

let time = 1500;
let timerRunning = false;

function startTimer(){

if(timerRunning){
return;
}

timerRunning = true;

let countdown = setInterval(function(){

let minutes =
Math.floor(time/60);

let seconds =
time%60;

document.getElementById("timer").innerHTML =
minutes + ":" +
(seconds < 10 ? "0" : "") +
seconds;

time--;

if(time < 0){

clearInterval(countdown);

document.getElementById("timer").innerHTML =
"🎉 Session Complete!";

timerRunning = false;

time = 1500;

}

},1000);

}