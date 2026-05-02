  
  import {NavLink} from "react-router-dom"
import './sidebar.css'
  export function Sidebar() {
    return (
    <div className="sidebar">

            <ul id="links-list">
                <li className="link"><NavLink to="/dashboard" className="nav-link">dashboard</NavLink></li>
                <li className="link"><NavLink to="/users" className="nav-link">users</NavLink></li>
                <li className="link"><NavLink to="/reports" className="nav-link">reports</NavLink></li></ul></div>
    )  
} 