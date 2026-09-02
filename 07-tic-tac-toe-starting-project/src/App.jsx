import { useState } from "react";
import Gamebaord from "./Components/GameBoard";
import GameOver from "./Components/GameOver";
import Logs from "./Components/Logs";
import Player from "./Components/Player";
import { WINNING_COMBINATIONS } from "./winning-combinations";

function deriveCurrentUser(user) {
  let currentUser = "X";

  if (user.length > 0 && user[0].activeSymbol === "X") {
    currentUser = "O";
  }
  return currentUser;
}
let board = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

let PLAYERS = { X: "Player 1", O: "Player 2" };

function App() {
  let [turnLog, setTurnLog] = useState([]);

  let [players, setPlayers] = useState(PLAYERS);

  function updateUser(symbol, value) {
    setPlayers((oldpLayers) => {
      const newPlayers = { ...oldpLayers, [symbol]: value };
      console.log(symbol, value);
      return newPlayers;
    });
  }

  const activeUser = deriveCurrentUser(turnLog);

  let gameBoard = [...board.map((item) => [...item])];
  let winner = null;
  for (let turn of turnLog) {
    const { square, activeSymbol } = turn;
    let { row, col } = square;
    gameBoard[row][col] = activeSymbol;
  }

  for (const comb of WINNING_COMBINATIONS) {
    const sq1 = gameBoard[comb[0].row][comb[0].column];
    const sq2 = gameBoard[comb[1].row][comb[1].column];
    const sq3 = gameBoard[comb[2].row][comb[2].column];
    if (sq1 && sq1 === sq2 && sq2 === sq3)
      if (sq1 === "X") {
        winner = "X";
      } else {
        winner = "O";
      }
  }

  const isDraw = turnLog.length === 9 && !winner;

  function rematch() {
    setTurnLog([]);
  }

  function handleActiveUser(rowIndex, colIndex) {
    setTurnLog((prevTurnLog) => {
      const currentUser = deriveCurrentUser(prevTurnLog);
      let newLog = [
        {
          square: { row: rowIndex, col: colIndex },
          activeSymbol: currentUser,
        },
        ...prevTurnLog,
      ];

      return newLog;
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            name={PLAYERS.X}
            symbol="X"
            updateUsers={updateUser}
            activeUser={activeUser === "X"}
          ></Player>
          <Player
            name={PLAYERS.O}
            symbol="O"
            updateUsers={updateUser}
            activeUser={activeUser === "O"}
          ></Player>
        </ol>
        {(winner || isDraw) && (
          <GameOver
            players={players}
            restart={rematch}
            winner={winner}
          ></GameOver>
        )}
        <Gamebaord
          handleSquareSelect={handleActiveUser}
          board={gameBoard}
        ></Gamebaord>
      </div>
      <Logs turns={turnLog}></Logs>
    </main>
  );
}

export default App;
