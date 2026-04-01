const ul = document.querySelector("#taskList") // main list where tasks go
const addTask = document.querySelector("#addTask") // add button
const taskInput = document.querySelector("#taskInput") // input field

function addTaskFunction(){
     
    // only add task if input is not empty
    if (taskInput.value!=""){

    const li=document.createElement("li") // create a new task item
    const del =document.createElement("button") // create delete button

    del.textContent="clear" // button label
    del.classList.add("deleteBtn") // apply styling

    li.textContent=taskInput.value // set task text
    
    li.appendChild(del) // attach button to the task

    // remove task when delete button is clicked
    del.addEventListener("click", (e) => {
        li.remove()
    })
    
    ul.appendChild(li) // add task to the list
    taskInput.value="" // clear input after adding
    }
}

addTask.addEventListener("click",addTaskFunction) // click button to add task

// allow Enter key to add task
taskInput.addEventListener("keydown",(event) =>{
    if (event.key==="Enter"){
        addTaskFunction()
    }
})