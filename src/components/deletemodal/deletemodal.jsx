import {useState} from "react"
import "./deletemodal.css"

export function DeleteModel({userToDelete, handleConfirmDelete, setIsdeletemodal}) {
return (
  <div className="modal">
    <div className="modal-content">
      <p>Are you sure you want to delete {userToDelete?.name}?</p>

      <button onClick={() => setIsdeletemodal(false)}>
        Cancel
      </button>

      <button onClick={handleConfirmDelete}>
        Delete
      </button>
    </div>
  </div>
)
}