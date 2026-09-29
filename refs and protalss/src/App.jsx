import Counter from "./components/counter.jsx";
import Player from "./components/Player.jsx";

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <Counter title={"easy"} challengeTime={1}></Counter>
        <Counter title={"hmm"} challengeTime={5}></Counter>
        <Counter title={"hainaHola"} challengeTime={10}></Counter>
        <Counter title={"bhok"} challengeTime={15}></Counter>
      </div>
    </>
  );
}

export default App;
