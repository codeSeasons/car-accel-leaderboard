import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="stack">
      <h2>404</h2>
      <p>Page not found.</p>
      <Link className="btn" to="/">Go Home</Link>
    </section>
  );
}