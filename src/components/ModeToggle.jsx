export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="row">
      <button className={mode === "street" ? "btn active" : "btn"} onClick={() => onChange("street")}>
        Street cars only
      </button>
      <button className={mode === "anything" ? "btn active" : "btn"} onClick={() => onChange("anything")}>
        Anything fast
      </button>
    </div>
  );
}