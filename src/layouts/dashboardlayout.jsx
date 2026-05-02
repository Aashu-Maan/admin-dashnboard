
import {Sidebar} from "../components/sidebar"
import {Topbar} from "../components/topbar"
import {Outlet} from "react-router-dom"
import "./dasboardlayout.css"
export function DashboardLayout() {
   
    return (
    
         <div className="dashboard-layout">
            
             <Topbar />
      <div id="container">
        <Sidebar />
       
        <div id="main-content">
<Outlet />
        </div>
        </div>
        </div> 
    
    )
}