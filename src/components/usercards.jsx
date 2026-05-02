
import './usercard.css'

export function Usercards({name, number, description}) {
    return (
         <div className="user-card">
        <h3>{name}</h3>       
        <hr></hr>
        <h4>{number}</h4>
        <p>{description}</p>
                </div>
    )
} 