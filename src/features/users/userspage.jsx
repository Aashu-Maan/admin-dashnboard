import { useState, useEffect } from "react";
import {UsersStatusChart} from "../../components/charts/userstatuschart"
import '../dashboard/dashboardpage.css'
import {UsersTable} from "../../components/userstable/usertable"
export function UsersPage() {
     const [loading, setLoading] = useState(true);
      const [users, setUsers] = useState(() => {
                 const savedUsers = localStorage.getItem("users");
                 if (savedUsers) {
                     return JSON.parse(savedUsers);
                 } else {
                     return [];
                 }
         });
        
         
         useEffect(() => {
             setTimeout(() => {
                 setLoading(false);
             }, 2000);
         }, []);
         useEffect(() => {
             localStorage.setItem("users", JSON.stringify(users));
         }, [users])

 
   

    return (
        <div id="users-page">
        <h1>Users Page</h1>
          
          
             <section id="user-section">
                           { loading ? <p>Loading users...</p> : users.length === 0 ? <p>No users found.</p> :
                           <UsersTable users={users} setUsers={setUsers}/>
            }
                        </section>
        </div>

    )
}