import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="serif-italic" style={{ color: "#686761" }}>404</p>
      <h1 style={{ fontSize: "2.2rem", letterSpacing: "-0.04em", lineHeight: 1.08 }}>
        Page not found
      </h1>
      <p style={{ color: "#3c3c38" }}>
        That page does not exist. Head back to the portfolio.
      </p>
      <Link className="btn btn-ink" href="/" style={{ justifySelf: "center", marginTop: 8 }}>
        Go home
      </Link>
    </main>
  );
}
