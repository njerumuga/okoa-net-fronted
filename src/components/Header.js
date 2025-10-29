import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <header className="site-header">
            <div className="brand">
                <div className="logo-circle">O</div>
                <div>
                    <h1>OkoaNet</h1>
                    <p className="slogan">Save More. Browse More.</p>
                </div>
            </div>

            {/* Hamburger button for mobile */}
            <button
                className={`hamburger ${isOpen ? "open" : ""}`}
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Navigation links */}
            <nav>
                <ul className={`nav-links ${isOpen ? "active" : ""}`}>
                    <li>
                        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    </li>
                    <li>
                        <Link to="/plans" onClick={() => setIsOpen(false)}>Plans</Link>
                    </li>
                    <li>
                        <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
