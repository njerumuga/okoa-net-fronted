import { useState } from "react";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleLogin = (e) => {
        e.preventDefault();
// This is a placeholder login — in the real system you would verify against server data.


        const stored = localStorage.getItem("_okoa_demo_user_email");
        if (stored && email === stored && password === "password") {
            alert("Demo login successful — you can now access protected features in a real app.");
        } else {
            alert("Demo: enter any email and use password = password to try demo login. Or sign up via M‑Pesa contact.");
        }
    };


    return (
        <section className="login">
            <h2>Login / Contact</h2>
            <form onSubmit={handleLogin} className="login-form">
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button className="btn primary" type="submit">Login</button>
            </form>


            <div className="contact-block">
                <h3>Contact OkoaNet</h3>
                <p>📞 <strong>0704196402</strong></p>
                <p>📧 <a href="mailto:knjeru13@gmail.com">knjeru13@gmail.com</a></p>
                <p>📘 <a href="https://www.facebook.com/softwareengineer.njeru" target="_blank" rel="noreferrer">Facebook</a></p>
                <p className="small">To buy a plan: send M‑Pesa to our paybill and message us the plan name — we'll activate your access.</p>
            </div>
        </section>
    );
}
