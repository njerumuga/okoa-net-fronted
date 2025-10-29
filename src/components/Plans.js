import { useState } from "react";

const PLANS = [
    { id: 1, name: "Daily Fast", desc: "24 hours high-speed", price: 40 },
    { id: 2, name: "Daily Lite", desc: "24 hours normal-speed", price: 30 },
    { id: 3, name: "Daily 1GB", desc: "1 GB data", price: 15 },
    { id: 4, name: "Daily 400MB", desc: "400 MB data", price: 12 },
    { id: 5, name: "Daily 150MB", desc: "150 MB data", price: 5 },
    { id: 6, name: "12 Hrs Unlimited", desc: "Unlimited for 12 hours", price: 20 },
    { id: 7, name: "Weekly 2GB", desc: "2 GB valid for 7 days", price: 40 },
    { id: 8, name: "Weekly Unlimited", desc: "7 days unlimited", price: 200 },
    { id: 9, name: "Monthly 40GB", desc: "40 GB valid 30 days", price: 500 },
    { id: 10, name: "Monthly Unlimited", desc: "30 days unlimited", price: 750 },
];

export default function Plans() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token"); // Assuming JWT stored on login

    const handleGetPlan = (plan) => {
        setSelectedPlan(plan);
        setModalOpen(true);
        setMessage("");
        setPhone("");
    };

    const handleSubmit = async () => {
        if (!phone) {
            setMessage("Please enter your phone number.");
            return;
        }

        try {
            const res = await fetch("/api/payments/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    plan_id: selectedPlan.id,
                    amount_ksh: selectedPlan.price,
                    phone_number: phone,
                }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessage("Payment simulated successfully! Status: pending.");
            } else {
                setMessage(data.error || "Error creating payment.");
            }
        } catch (err) {
            console.error(err);
            setMessage("Network or server error.");
        }
    };

    return (
        <section className="plans">
            <h2>OkoaNet Packages</h2>
            <div className="plans-grid">
                {PLANS.map((plan) => (
                    <article key={plan.id} className="plan-card">
                        <div className="plan-top">
                            <h3>{plan.name}</h3>
                            <p className="small">{plan.desc}</p>
                        </div>
                        <div className="plan-price">KSh {plan.price}</div>
                        <button className="btn primary" onClick={() => handleGetPlan(plan)}>
                            Get Plan
                        </button>
                    </article>
                ))}
            </div>

            {modalOpen && (
                <div className="modal">
                    <h3>Pay for {selectedPlan.name}</h3>
                    <input
                        type="text"
                        placeholder="Enter phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <button className="btn primary" onClick={handleSubmit}>
                        Confirm Payment
                    </button>
                    <button className="btn outline" onClick={() => setModalOpen(false)}>
                        Cancel
                    </button>
                    {message && <p style={{ marginTop: "12px" }}>{message}</p>}
                </div>
            )}

            <p className="note">
                Payments are simulated. In real deployment, integrate M-Pesa/STK Push.
            </p>
        </section>
    );
}
