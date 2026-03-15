function completeTask(button){

let activity = button.parentElement;

let status = activity.querySelector(".status");

status.textContent = "Completed";

status.classList.remove("pending");

status.classList.add("completed");

button.disabled = true;

button.textContent = "Done";

}