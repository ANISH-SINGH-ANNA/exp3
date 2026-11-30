const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#tasks");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
function save(){ localStorage.setItem("tasks", JSON.stringify(tasks)); render(); }
function render(){
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const li=document.createElement("li"), check=document.createElement("input"), label=document.createElement("span"), del=document.createElement("button");
    check.type="checkbox"; check.checked=task.done; check.setAttribute("aria-label","Mark task complete");
    label.textContent=task.text; if(task.done) label.className="done";
    check.addEventListener("change",()=>{tasks[index].done=check.checked;save();});
    del.textContent="Delete"; del.className="delete"; del.addEventListener("click",()=>{tasks.splice(index,1);save();});
    li.append(check,label,del); list.append(li);
  });
}
form.addEventListener("submit", event=>{event.preventDefault();const text=input.value.trim();if(!text)return;tasks.push({text,done:false});input.value="";save();input.focus();});
render();