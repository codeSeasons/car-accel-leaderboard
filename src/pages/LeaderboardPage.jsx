import { useEffect, useRef, useState } from "react";
import { useCarsApi } from "../hooks/useCarsApi.js";
import CarTable from "../components/CarTable.jsx";

function normalizeCustomCar(c) {
  return {
    key: `custom-${c.id}`,
    year: c.year ?? null,
    make: c.make ?? null,
    model: c.model ?? null,
    trim: c.trim ?? "",
    zeroTo60Mph: c.zeroTo60Mph ?? null,
    notes: c.notes ?? "",
    source: "custom",
  };
}

function toNumberOrNull(v) {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

export default function LeaderboardPage() {
  const { getCustomCars } = useCarsApi();

  const [cars, setCars] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const headingRef = useRef(null);

  async function load() {
    try {
      setStatus("loading");
      setError("");

      const data = await getCustomCars();
      const normalized = (Array.isArray(data) ? data : []).map(normalizeCustomCar);

      //keep only entries with a valid 0–60 time
      const ranked = normalized
        .map((c) => {
          const t = toNumberOrNull(c.zeroTo60Mph);
          return t === null ? null : { ...c, zeroTo60Mph: t };
        })
        .filter(Boolean)
        //fastest first (lowest time)
        .sort((a, b) => a.zeroTo60Mph - b.zeroTo60Mph);

      //this is what actually updates what gets displayed
      setCars(ranked);

      setStatus("success");
      headingRef.current?.focus?.();
    } catch (e) {
      setStatus("error");
      setError(e.message || "Unknown error");
    }
  }

  useEffect(() => {
    load();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="stack">
      <div className="row space">
        <h2 tabIndex={-1} ref={headingRef}>
          Leaderboard
        </h2>
        <button className="btn" onClick={load}>
          Refresh
        </button>
      </div>

      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p className="error">Error: {error}</p>}

      {/*always display table (even if empty) */}
      {status === "success" && <CarTable cars={cars} />}
    </section>
  );
}