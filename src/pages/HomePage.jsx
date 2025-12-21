import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="stack">
      <h1>AccelRank</h1>
      <p>Compare acceleration times and add your own cars to the leaderboard.</p>

      <div className="row">
        <Link className="btn" to="/leaderboard">View Leaderboard</Link>
        <Link className="btn" to="/admin">Admin</Link>
      </div>
    </section>
  );
}