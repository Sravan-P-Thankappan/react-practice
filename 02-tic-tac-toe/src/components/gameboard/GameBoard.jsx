
export const GameBoard = ({ board, onSelectPlayer }) => {


    return (
        <ol id="game-board">
            {board.map((row, rowI) => {
                return (
                    <li key={rowI}>
                        <ol>
                            {row.map((playerSymbol, colI) => {
                                return (
                                    <li key={colI}>
                                        <button disabled={playerSymbol !== null} onClick={() => onSelectPlayer(rowI, colI)}>{playerSymbol}</button>
                                    </li>
                                )
                            })}
                        </ol>
                    </li>
                )
            })}
        </ol>
    )
}
