import { useRef, useState } from "react";

export default function Player() {
  const playerName = useRef();
  let [defaultName, setDefaultName] = useState("unknown entity");

  function updateName() {
    if (playerName.current.value) {
      setDefaultName(playerName.current.value);
      playerName.current.value = "";
    }
  }

  return (
    <section id="player">
      <h2>Welcome {defaultName}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={updateName}>Set Name</button>
      </p>
    </section>
  );
}
