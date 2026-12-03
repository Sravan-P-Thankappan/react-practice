


const Log = ({ turns }) => {
    return (
        <ol id='log'>
            {turns.map((turn) => (
                <li
                    key={`${turn.square.row}${turn.square.col}`}>
                    {turn.activePlayer} selected {turn.square.row}, {turn.square.col}
                </li>
            )
            )}
        </ol>
    )
}

export default Log