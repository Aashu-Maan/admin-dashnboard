import './dashboardpage.css'
import { useState, useEffect } from "react"
import { Usercards } from '../../components/usercards'


import {UsersStatusChart} from "../../components/charts/userstatuschart"
import {UsersTable} from "../../components/userstable/usertable"
export function DashboardPage() {
   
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

    
    const deleteUser = (email) => {
        setUsers(users.filter(user => user.email !== email));
    }
    
    const activeUsers = users?.filter((user) => user.status.toLowerCase() === "active").length
    const disabledUsers = users?.filter((user) => user.status.toLowerCase() === "disabled").length
    const editorUsers = users?.filter((user) => user.role.toLowerCase() === "editor").length
    const adminUsers = users?.filter((user) => user.role.toLowerCase() === "admin").length
    

    
    return (
        <div id="dashboard-page">
            <div className="dashboard-header">
 
                <h3>Admin Dashboard</h3>

            </div>
        
            <div id="info-section">
                <Usercards name={"Total users"} number={users.length} description={"Total number of users in the system"} />
                <Usercards name={"Admins"} number={users.filter(user => user.role.toLowerCase() === "admin").length} description={"Total admins"} />
                <Usercards name={"Active Sessions"} number={users.filter(user => user.status.toLowerCase() === "active").length} description={"Number of active user sessions"} />
                <Usercards name={"Disabled"} number={users.filter(user => user.status.toLowerCase() === "disabled").length} description={"Number of disabled users"} />
            </div>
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