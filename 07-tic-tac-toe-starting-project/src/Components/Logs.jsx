export default function Logs({ turns }) {
  return (
    <ol id="log">
      {turns.map((item, itemIndex) => (
        <li key={`${item.square.row}${item.square.col}`}>
          {item.activeSymbol} selected {item.square.row},{item.square.col}
        </li>
      ))}
    </ol>
  );
}
