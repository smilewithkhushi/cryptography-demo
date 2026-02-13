import Link from "next/link";
import { techniques } from "@/lib/crypto-techniques";

export default function Home() {
  return (
    <main className="page-wrap">
      <section className="hero">
        <p className="kicker">Cryptography Basics</p>
        <h1>Minimal Cyber Lab</h1>
        <p className="intro">
          Pick a technique to learn its definition, real use case, and interactive demo.
        </p>
      </section>

      <section className="cards-grid">
        {techniques.map((item) => (
          <Link key={item.slug} href={`/techniques/${item.slug}`} className="tech-card">
            <span className="chip">{item.category}</span>
            <h2>{item.name}</h2>
            <p>{item.definition}</p>
            <span className="card-link">Open demo</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
