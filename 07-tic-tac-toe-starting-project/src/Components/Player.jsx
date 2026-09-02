import { useState } from "react";

export default function Player({ name, symbol, activeUser, updateUsers }) {
  const [editable, SetEditable] = useState(true);
  const [playerName, SetPlayerName] = useState(name);

  let displayName = <span className="player-name">{playerName}</span>;

  if (!editable) {
    displayName = (
      <input
        value={playerName}
        type="text"
        onChange={(e) => {
          SetPlayerName(e.target.value);
        }}
      />
    );
  }
  function toogleEdit() {
    SetEditable((edit) => !edit);
  }

  return (
    <li className={activeUser ? "active" : undefined}>
      <span className="player">
        {displayName}
        <span className="player-symbol">{symbol}</span>
      </span>
      {editable && <button onClick={toogleEdit}>Edit</button>}
      {!editable && (
        <button
          onClick={() => {
            toogleEdit();
            updateUsers(symbol, playerName);
          }}
        >
          Save
        </button>
      )}
    </li>
  );
}
