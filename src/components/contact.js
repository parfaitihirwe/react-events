import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!email || !message) {
      setStatus("Please fill in email and message.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("https://my-api-i3oo.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Portfolio Visitor",
          email,
          subject: `Mobile: ${mobile}`,
          message,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Message sent successfully! 🎉");
        setEmail("");
        setMobile("");
        setMessage("");
      } else {
        setStatus(data.error || "Something went wrong.");
      }
    } catch (err) {
      setStatus("Could not send message. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact" id="contact">
      <h2>Get In Touch</h2>
      <p className="contact-subtitle">
        I'm always open to new opportunities, collaborations, or project ideas.
        Feel free to reach out if you'd like to work together or have any
        questions.
      </p>

      <div className="contact-form">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Please enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Mobile</label>
          <input
            type="text"
            placeholder="Enter mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
          />
        </div>

        {status && <p className="form-status">{status}</p>}

        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Sending..." : "Submit →"}
        </button>
      </div>

      <p className="copyright">Copyright text ❤️</p>
    </section>
  );
}