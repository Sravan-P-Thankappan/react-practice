import { useState } from "react"
import { GameBoard } from "./components/gameboard/GameBoard"
import Players from "./components/player/Players"
import { WINNING_COMBINATIONS } from "./winning-combination";
import Log from "./components/log/Log";
import GameOver from "./components/gameover/GameOver";


function deriveActivePlayer(gameTurn) {
  let currentPlayer = 'X'
  if (gameTurn.length && gameTurn[0].activePlayer === 'X') {
    currentPlayer = '0';
  }
  return currentPlayer;
}

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]


function App() {

  const [gameTurn, setGameTurn] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurn);

  let gameBoard = initialGameBoard;
  for (const turn of gameTurn) {
    const { square: { row, col }, activePlayer } = turn;
    gameBoard[row][col] = activePlayer;
  }

  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = firstSquareSymbol;
    }
  }

  const handleActivePlayer = (rowIndex, colIndex) => {

    setGameTurn((prevTurn) => {
      const currentPlayer = deriveActivePlayer(prevTurn);
      const updatedTurn = [
        { square: { row: rowIndex, col: colIndex }, activePlayer: currentPlayer },
        ...prevTurn
      ];
      return updatedTurn;
    });

  }
  return (
    <main>
      <div id="game-container">
        <Players activePlayer={activePlayer} />
        {winner && <GameOver winner={winner} />}
        <GameBoard  
          board={gameBoard}
          onSelectPlayer={handleActivePlayer}
        />
      </div>
      <Log turns={gameTurn} />
    </main>
  )
}

export default App
