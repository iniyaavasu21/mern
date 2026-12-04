/* import { useEffect, useState } from "react";
function Users(){
    const [users, setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => setUsers(data))
        .catch(error => console.log(error));
    },[]);
    return(
        <div>
            <h1>Users</h1>
                {users.slice(0 ,5).map(user=>(
                    <p key={user.id}>{user.name}</p>
                ))}
        </div>
    )
}
export default Users; */

import { useEffect, useState } from "react";
import axios from "axios";
function Users(){
    const [users, setUsers]=useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => setUsers(data))
        .catch(error => console.log(error));
    },[]);
    return(
        <div>
            <h1>Users</h1>
                {users.slice(0 ,5).map(user=>(
                    <p key={user.id}>{user.name}</p>
                ))}
        </div>
    )
}
export default Users;