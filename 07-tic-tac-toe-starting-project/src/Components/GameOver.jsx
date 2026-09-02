export default function GameOver({ winner, restart, players }) {
  return (
    <div id="game-over">
      <h2>Game Over</h2>
      {winner && <p>{players[winner]} WON!!!</p>}
      {!winner && <p>Its an Draw.</p>}
      <button onClick={restart}>Rematch</button>
    </div>
  );
}
