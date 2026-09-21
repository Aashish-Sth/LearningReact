export default function Calculator({ state, updateState }) {
  return (
    <div id="user-input" className="input-group">
      {Object.entries(state).map(([key, value]) => {
        return (
          <div key={key}>
            <label>{key}</label>
            <input
              type="number"
              value={value}
              onChange={(e) => {
                updateState(key, Number(e.target.value));
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
