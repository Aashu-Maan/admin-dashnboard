import {useState} from "react";
import {Createform} from "../createform"
import {Editusermodal} from "../../features/dashboard/editusermodal"
import {DeleteModel} from "../deletemodal/deletemodal"
import "./userTable.css"

export function UsersTable({users, setUsers}) {
     const allUsers = [
        { id: "j1", name: "John Doe", email: "john@email.com", role: "Admin", status: "Active" },
        { id: "s1", name: "Sara Smith", email: "sara@email.com", role: "Editor", status: "Active" },
        { id: "m1", name: "Mike Ross", email: "mike@email.com", role: "User", status: "Disabled" },
        { id: "a1", name: "Anna Brown", email: "anna@email.com", role: "User", status: "Active" },
        { id: "d1", name: "David Lee", email: "david@email.com", role: "User", status: "Disabled" }
    ]
     const [isCreateModelOpen, setIsCreateModelOpen] = useState(false);
      const [searchTerm, setSearchTerm] = useState("");
 let [currentPage, setcurrentPage] = useState(1);
        const [isEditModelOpen, setIsEditModelOpen] = useState(false);
         const [selectedUser, setSelectedUser] = useState(null);
         const [userToDelete, setUserToDelete] = useState(null)
        const [isDeltemodelOpen, setIsdeletemodal] = useState(false);
        const [openMenuIndex, setOpenMenuIndex] = useState(null)
      const filteredUsers = users.length > 0 ? users.filter(user => {
        const users = user.name?.toLowerCase().includes(searchTerm.toLowerCase().trim()) || user.email?.toLowerCase().includes(searchTerm.toLowerCase().trim())
        return users
    }) : [];
     
  const [sortFeild, setSortFeild] = useState(null);
    const [sortDirection, setSortDirection] = useState("asc")
let sortedUsers = [...filteredUsers].sort((a, b) => {
        if(sortDirection === "asc") {
           return a.name.localeCompare(b.name)
        } else if(sortDirection === "desc") {
            return b.name.localeCompare(a.name)
        }
    })
       
       
        const usersPerPage = 4;
        const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
        const startIndex = (currentPage - 1) * usersPerPage;
        const endIndex = startIndex + usersPerPage;
        const currentUsers = sortedUsers.slice(startIndex, endIndex);
        const pageNumber = users.length > 0 ? Array.from({ length: totalPages }, (_, i) => i + 1) : [];

      const changeOrder = () => {
        setSortFeild("name")
        if(sortDirection === "asc") {
            return setSortDirection("desc")
        } else {
            setSortDirection("asc")
        }
       
}
 const handleConfirmDelete = () => {
       setUsers(users.filter(user => user.email !== userToDelete.email));
       
    }
    return (
        <>
        <div className="user-header"> <button className="create-btn" onClick={() => setIsCreateModelOpen(true)}>create user</button> <h3>Users</h3>   <input type="text" id="search-input" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />   </div>
         {
                    <>
                        <table id="user-table">
                            <thead>
                                <tr>
                                    <th><button onClick={() => changeOrder()}>Name</button><span>{sortFeild === "name" ? (sortDirection === "asc" ? "<" : ">") : ""}</span></th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    currentUsers.map((user, index) => {
                                        return (

                                            <tr key={index}>  
                                                <td>{user.name}</td>
                                                <td>{user.email}</td>
                                                <td>{user.role}</td>
                                                <td><span className={`status status-${user.status.toLowerCase()}`}>{user.status}</span></td>
                                                <td><button className="btn edit-btn" onClick={() => {
                                                    setOpenMenuIndex(openMenuIndex === index ? null : index)
                                                  setSelectedUser(user);
                                                   }}>:</button>
                                             {openMenuIndex === index && (
                      <div className="menu">
      <button className="actions-buttons" onClick={() => setIsEditModelOpen(true)}>Edit</button>
      <button className="actions-buttons" onClick={() => handleDisable(user)}>Disable</button>
      <button className="actions-buttons" onClick={() => {
        setUserToDelete(user)
        setIsdeletemodal(true)
      }}>
       Delete
      </button>
    </div>
  )}
                                               </td>
                                            </tr>
                                        )
                                    })

                                }
                            </tbody>
                        </table>
                        <div className="pagination"><button disabled={currentPage === 1} onClick={() => setcurrentPage(currentPage - 1)}>prev</button>
                            <button disabled={currentPage === totalPages} onClick={() => setcurrentPage(currentPage + 1)}>next</button></div>

                    </>

                }           
               
               {isCreateModelOpen && <Createform users={users} setUsers={setUsers} setIsCreateModelOpen={setIsCreateModelOpen} />}
               {isEditModelOpen && <Editusermodal user={selectedUser} setIsModelOpen={setIsEditModelOpen} setUsers={setUsers} />}
               {isDeltemodelOpen && <DeleteModel userToDelete={userToDelete} handleConfirmDelete={handleConfirmDelete} setIsdeletemodal={setIsdeletemodal}/>}
               </>
    )
}