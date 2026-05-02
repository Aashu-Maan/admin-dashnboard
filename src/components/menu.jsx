export function Menu() {
    return (
          <div className="menu">
      <button onClick={() => handleEdit(user)}>Edit</button>
      <button onClick={() => handleDisable(user)}>Disable</button>
      <button onClick={() => {
        setUserToDelete(user)
        setIsDeleteModalOpen(true)
      }}>
        Delete
      </button>
    </div>
  
    )
}