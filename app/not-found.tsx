import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-wrap page-detail">
      <section className="panel center-panel">
        <h1>Technique not found</h1>
        <p>This demo page does not exist.</p>
        <Link href="/" className="back-link">
          Return to home
        </Link>
      </section>
    </main>
  );
}
