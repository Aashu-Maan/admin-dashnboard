import {UsersStatusChart} from "./../components/charts/userstatuschart"
import { useState } from "react";

export function ReportsPage() {
    
    const [users, setUsers] = useState(() => {
                     const savedUsers = localStorage.getItem("users");
                     if (savedUsers) {
                         return JSON.parse(savedUsers);
                     } else {
                         return [];
                     }
             });
              const activeUsers = users?.filter((user) => user.status.toLowerCase() === "active").length
    const disabledUsers = users?.filter((user) => user.status.toLowerCase() === "disabled").length
    const editorUsers = users?.filter((user) => user.role.toLowerCase() === "editor").length
    const adminUsers = users?.filter((user) => user.role.toLowerCase() === "admin").length

    return (
        <div>
            <h1>Reports Page</h1>
              <section id="chart-section">
                <div className="chart-card">
                    <h3>Users by roles</h3>
                    <UsersStatusChart active={editorUsers} disabled={adminUsers}/>
                </div>
            <div className="chart-card">
                    <h3>Users by status</h3>
                    <UsersStatusChart active={activeUsers} disabled={disabledUsers}/>
                </div> 
           
            </section>
        </div>
    )
}