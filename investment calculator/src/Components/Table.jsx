import { formatter } from "../util/investment";

export default function Table({ anualData }) {
  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Intrest (Year)</th>
          <th>Total Intrest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>

      {
        <tbody>
          {anualData.map((item, index) => (
            <tr key={index}>
              <td>{item.year}</td>
              <td>{formatter.format(item.valueEndOfYear)}</td>
              <td>{formatter.format(item.interest)}</td>
              <td>{formatter.format(item.totalIntrest)}</td>
              <td>{formatter.format(item.investedCapital)}</td>
            </tr>
          ))}
        </tbody>
      }
    </table>
  );
}
