import { Link } from "react-router-dom";


export default function Home() {
    return (
        <section className="hero">
            <div className="hero-inner">
                <h2>Welcome to OkoaNet</h2>
                <p className="lead">Affordable, reliable Wi‑Fi in Meru — Nchiru area.</p>
                <div className="hero-cta">
                    <Link className="btn primary" to="/plans">View Packages</Link>
                    <Link className="btn outline" to="/login">Login / Contact</Link>
                </div>
            </div>
        </section>
    );
}