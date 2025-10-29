import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Plans from "./components/Plans";
import Login from "./components/Login";
import Header from "./components/Header"; // ✅ new header

function App() {
    return (
        <Router>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/plans" element={<Plans />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </main>

            <footer className="site-footer">
                <p>© {new Date().getFullYear()} OkoaNet — Save More. Browse More.</p>
                <p>
                    Contact: 0704196402 • knjeru13@gmail.com •{" "}
                    <a
                        href="https://www.facebook.com/softwareengineer.njeru"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Facebook
                    </a>
                </p>
            </footer>
        </Router>
    );
}

export default App;
