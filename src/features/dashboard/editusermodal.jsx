import { useState } from "react"
import "./editusermodal.css"    

export function Editusermodal({ user, setIsModelOpen, setUsers }) {
    const [selectedUser, setSelectedUser] = useState(user);

    const updateUser = (updatedUser) => {
        setUsers(users => users.map(u => u.email === updatedUser.email ? updatedUser : u));
    }
    return (
         <div className="edit-model">
                    <div className="model-content">
                        <h3>Edit User</h3>
                        <form>
                            <div className="form-group">
                                <label>Name:</label>
                                <input type="text" value={selectedUser?.name || ""} onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Email:</label>
                                <input type="email" value={selectedUser?.email || ""} onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}/>
                            </div>
                            <div className="form-group">
                                <label>Role:</label>
                                <select value={selectedUser?.role || ""} onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}>
                                    <option value="Admin">Admin</option>
                                    <option value="Editor">Editor</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <button className="btn save-btn" onClick={() => { updateUser(selectedUser); setIsModelOpen(false); }}>Save</button>
                                <button className="btn cancel-btn" onClick={() => setIsModelOpen(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
    ) 
}