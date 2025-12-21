function maybe(v, suffix = "") {
  if (v === null || v === undefined || v === "") return "—";
  return `${v}${suffix}`;
}

export default function CarTable({ cars }) {
  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Car</th>
            <th>0–60 mph (s)</th>
            <th>Source</th>
            <th>Notes</th>
          </tr>
        </thead>

        <tbody>
          {cars.map((c, idx) => (
            <tr key={c.key}>
              <td>#{idx + 1}</td>

              <td>
                <div className="car-title">
                  {maybe(c.year)} {maybe(c.make)} {maybe(c.model)} {c.trim ? `(${c.trim})` : ""}
                </div>
              </td>

              <td className="mono">{maybe(c.zeroTo60Mph, "s")}</td>

              <td className="car-sub">{c.notes || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}