import { useEffect, useState } from "react";
function Users(){
    const [todos, setTodos]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/todos")
        .then(response => response.json())
        .then(data => setTodos(data))
        .catch(error => console.log(error));
    },[]);
    return(
        <div>
            <h1>Todos</h1>
                {todos.map(todo=>(
                    <p key={todo.id}>{todo.title}</p>
                ))}
        </div>
    )
}
export default Users;