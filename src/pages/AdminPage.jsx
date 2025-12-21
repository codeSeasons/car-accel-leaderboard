import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useCarsApi } from "../hooks/useCarsApi.js";
import FormField from "../components/FormField.jsx";

function toNumberOrNull(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export default function AdminPage() {
  const { role } = useContext(AppContext);
  const isAdmin = role === "admin";

  const { createCustomCar } = useCarsApi();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // empty defaults so placeholders show
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");
  const [zeroTo60Mph, setZeroTo60Mph] = useState("");
  const [notes, setNotes] = useState("");

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    // ✅ server-side behavior still needs real auth;
    // but this correctly blocks creation in the UI/app logic
    if (!isAdmin) {
      setError("Only admins can create custom cars. Switch your role to admin.");
      return;
    }

    const y = toNumberOrNull(year);
    const t60 = toNumberOrNull(zeroTo60Mph);

    if (!make.trim()) return setError("Make is required.");
    if (!model.trim()) return setError("Model is required.");
    if (y === null) return setError("Year must be a valid number.");
    if (t60 === null) return setError("0–60 mph must be a valid number.");

    const payload = {
      year: y,
      make: make.trim(),
      model: model.trim(),
      trim: trim.trim(),
      zeroTo60Mph: Number(t60.toFixed(2)),
      notes: notes.trim(),
      source: "custom",
    };

    try {
      await createCustomCar(payload);

      setSuccess("Car added! Go to Leaderboard and hit Refresh to see it ranked.");

      // reset
      setYear("");
      setMake("");
      setModel("");
      setTrim("");
      setZeroTo60Mph("");
      setNotes("");
    } catch (e2) {
      setError(e2.message || "Create failed (POST).");
    }
  }

  return (
    <section className="stack">
      <h2>Create Custom Car</h2>

      {!isAdmin && (
        <p className="error">
          You are currently <strong>{role}</strong>. Only <strong>admin</strong> can create cars.
        </p>
      )}

      <form className="card stack" onSubmit={handleCreate}>
        <div className="row">
          <FormField label="Year *" value={year} onChange={setYear} placeholder="2020" type="number" />
          <FormField label="Make *" value={make} onChange={setMake} placeholder="Audi" />
          <FormField label="Model *" value={model} onChange={setModel} placeholder="RS3" />
        </div>

        <div className="row">
          <FormField label="Trim" value={trim} onChange={setTrim} placeholder="Performance" />
          <FormField
            label="0–60 mph (s) *"
            value={zeroTo60Mph}
            onChange={setZeroTo60Mph}
            placeholder="3.74"
            type="number"
          />
        </div>

        <FormField label="Notes" value={notes} onChange={setNotes} placeholder="Stage 1, tires, etc…" />

        <button className="btn" type="submit" disabled={!isAdmin}>
          Add
        </button>

        {error && <p className="error">Error: {error}</p>}
        {success && <p>{success}</p>}
      </form>
    </section>
  );
}