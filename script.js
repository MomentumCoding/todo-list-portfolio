// Get references to the HTML elements
const inputField = document.getElementById("inputField");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {
    // If the input field is empty, don't do anything
    if (inputField.value === '') {
        alert("You must write something!");
        return;
    }

    // Create a new list item (li)
    let li = document.createElement("li");
    li.innerHTML = inputField.value; // Set its text to the input value
    taskList.appendChild(li); // Add it to the task list

    // Add a delete button (span) to the list item
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // This is the 'x' character
    li.appendChild(span);

    // Clear the input field for the next task
    inputField.value = "";
    saveData(); // Save the new list to localStorage
}

// Add event listener for the 'Enter' key
inputField.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event listener for the whole task list (for completing and deleting tasks)
taskList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        // If a list item (LI) is clicked, toggle the 'completed' class
        e.target.classList.toggle("completed");
        saveData(); // Save the change
    } else if (e.target.tagName === "SPAN") {
        // If a delete button (SPAN) is clicked, remove its parent LI
        e.target.parentElement.remove();
        saveData(); // Save the change
    }
}, false);

// Function to save the current state of the task list to localStorage
function saveData() {
    localStorage.setItem("todoData", taskList.innerHTML);
}

// Function to load the task list from localStorage when the page loads
function loadData() {
    taskList.innerHTML = localStorage.getItem("todoData");
}

// Load the data as soon as the script runs
loadData();