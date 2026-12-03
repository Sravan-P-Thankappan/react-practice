import { useState } from "react"


const Player = ({ name, symbol, isActive }) => {

    const [isEditing, setisEditing] = useState(false);
    const [playerName, setPlayerName] = useState(name);

    const handleEditClick = () => {
        setisEditing((prev) => !prev);
    }

    const handleChange = (e) => {
        setPlayerName(e.target.value);
    }

    let btnCaption = 'Edit';
    if (isEditing) btnCaption = 'Save';
    return (
        <li className={`${isActive ? 'active' : undefined}`}>
            <span className="player">
                {
                    !isEditing ?
                        <span className="player-name">{playerName}</span>
                        :
                        <input type="text" value={playerName} id="" onChange={handleChange} />
                }
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{btnCaption}</button>
        </li>
    )
}

export default Player