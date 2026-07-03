// CONFIGURATION: Toggle these lines based on where you are testing
const API_BASE_URL = 'http://192.168.31.223:3000'; // Active: Use this for mobile phone testing
// const API_BASE_URL = 'http://localhost:3000';      // Commented out: Use this for local PC-only work

(async ()=>{
    showTodo()
})();

//event listners 
document.querySelector('#checkedAllTodos').addEventListener('click',async (event)=>{
    if(event.target && event.target.classList.contains('tododelete-btn')){
        const  todoDiv = event.target.closest('.user-todos');
        const checkbox = todoDiv.querySelector('input[name="checkbox"]');
        const todoId = checkbox.id;
        await deleteTodo(todoId);
    }
})

document.querySelector('#checkedAllTodos').addEventListener('change', async (event) => {
    // Check if the element that changed is one of our checkboxes
    if (event.target.name === 'checkbox') {
        const todoId = event.target.id;
        const isChecked = event.target.checked; // true if checked, false if unchecked

        console.log(`Checkbox changed for Todo ID: ${todoId}. Status: ${isChecked}`);

        // We only trigger the PUT request if the checkbox was turned ON (checked)
        if (isChecked) {
            await putTodo(todoId);
        }else{
            await putTodo(todoId);
        }
    }
});


document.querySelector('.addtodo-btn').addEventListener('click',async()=>{
    const todoInput = document.querySelector('#inputbox-todo').value;
    await addTodo(todoInput);
    document.querySelector('#inputbox-todo').value = '';
});


document.querySelector('#logout-btn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = '../index.html'; 
});

//functions

async function addTodo(todoInput) {
    const response = await fetch(`${API_BASE_URL}/api/v1/todo/post-todo`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "token":localStorage.getItem('token')
        },
        body:JSON.stringify({
            todo:todoInput
        })
    })

    const message = await response.json();
    console.log(message);
    await showTodo();
}

async function showTodo(){
    let htmlContent='';
    const response = await fetch(`${API_BASE_URL}/api/v1/todo/get-todo`,{
        "headers":{"token":localStorage.getItem('token')}
    });
    const todosobject  = await response.json();
    const todos = todosobject.todos;
    
    todos.forEach((todo, index) => {
        const isChecked = todo.isComplete ? 'checked' : ''; 
            htmlContent += `
                <div class='user-todos'>
                    <input type="checkbox" id="${todo._id}" name="checkbox" value="yes" ${isChecked}>
                    <span>${index + 1}. ${todo.todo}</span>
                    <button class="tododelete-btn">Delete</button>
            </div>`;

    });
    
    document.querySelector('#checkedAllTodos').innerHTML = htmlContent;
}

async function putTodo(todoId) {
    try{
        const response = await fetch(`${API_BASE_URL}/api/v1/todo/put-todo`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
                "token":localStorage.getItem('token'),
                "todoid":todoId
            }
        }) 

        if (response && response.ok) {
            console.log(`Todo ${todoId} successfully marked as completed in backend.`);
            await showTodo(); 
        } else {
            console.error(`Backend failed to update todo ${todoId}`);
            return;
        }
    }
    catch(error){
        console.error("Network error during instant update:", error);
        return;
    }
}

async function deleteTodo(todoId) {
    try{

    const response = await fetch(`${API_BASE_URL}/api/v1/todo/delete-todo`,{
        method:"DELETE",
        headers:{
            "Content-Type":"application/json",
            "token":localStorage.getItem('token'),
            "todoid":todoId
        }
    })

    if(response && response.ok){
        await showTodo();
        return await response.json();
    }else{
        console.log('backend failed to delete todo');
        return;
    }
    }catch(e){
        console.log("network error during deletion " + e);
        return;
    }
}
