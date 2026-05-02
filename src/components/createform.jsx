import "./createform.css"
import { useState, useEffect} from "react"

export function Createform({users, setUsers, setIsCreateModelOpen}) {
   // const [isModelOpen, setIsModelOpen] = useState(false); 
 const [name, setName] = useState("");
    const [email, setEmail] = useState(""); 
    const [role, setRole] = useState("Editor");
    
 const handleSubmit = (e) => {
        e.preventDefault();
        const newUser = { name, email, role, status: "Disabled" };    
        setUsers([...users, newUser]);  
        setIsCreateModelOpen(false);
    }
    

    return (
         <div className="create-model">
         <div className="user-content">
                        <h3>Create User</h3>
                        <form>
                            <div className="user-group">
                                <label>Name:</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="user-group">
                                <label>Email:</label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="user-group">
                                <label>Role:</label>
                                <select value={role} onChange={(e) => setRole(e.target.value)}>
                                    <option value="Admin">Admin</option>
                                    <option value="Editor">Editor</option>
                                </select>
                            </div>
                            <div className="user-group">
                                <button className="button create-btn" onClick={handleSubmit}>create</button>
                                <button className="button drop-btn" onClick={() => setIsCreateModelOpen(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                    </div>
    )
}