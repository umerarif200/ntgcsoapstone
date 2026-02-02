import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";
import { BsWhatsapp } from "react-icons/bs";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  useScrollReveal();

  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateForm = () => {
    const newErrors = { name: "", email: "", phone: "", message: "" };
    let isValid = true;

    if (!formState.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }
    if (!formState.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\+?\d{10,15}$/.test(formState.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Invalid phone number (10-15 digits, optional +)";
      isValid = false;
    }
    if (!formState.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!validateForm()) {
      setErrorMessage("Please fill out all required fields correctly.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    Object.entries(formState).forEach(([key, value]) => formData.append(key, value));
    formData.append("_captcha", "false");
    formData.append("_template", "table");
    formData.append("_subject", "New Contact Form Submission");
    formData.append("_cc", "joinumerkhan@gmail.com");

    try {
      const response = await fetch("https://formsubmit.co/tmining93@gmail.com", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSuccessMessage("✅ Your message has been sent successfully!");
        setFormState({ name: "", company: "", email: "", phone: "", product: "", message: "" });
        setErrors({ name: "", email: "", phone: "", message: "" });
      } else {
        setErrorMessage("❌ Error submitting form. Please try again.");
      }
    } catch (error) {
      setErrorMessage("❌ An error occurred. Please try again later.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section contact-section">
      <div
        className="container"
        style={{
          display: "grid",
          gap: "clamp(1rem, 4vw, 1.5rem)",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          padding: "0 clamp(0.5rem, 3vw, 1rem)",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div className="reveal">
          <h2
            className="section-title"
            style={{ fontSize: "clamp(1.75rem, 6vw, 2.25rem)", marginBottom: "1rem" }}
          >
            Get In Touch
          </h2>
          <p
            className="muted"
            style={{ fontSize: "clamp(0.9rem, 4vw, 1rem)", marginBottom: "1rem" }}
          >
            Have questions about our products or need a quote? Our team is ready to assist you with your mineral powder requirements.
          </p>

          <div style={{ display: "grid", gap: "clamp(0.75rem, 3vw, 1rem)", marginTop: "1rem" }}>
            <ContactInfo
              icon="📍"
              title="Headquarters"
              details="Plot 7/1, Phase I & II, Industrial Estate Hattar, District Haripur, Pakistan"
            />
            <ContactInfo icon="📞" title="Phone" details="+923235019856 / +923025611982" />
            <ContactInfo icon="📩" title="Email" details="tmining93@gmail.com" />
            <div>
              <h4 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1rem, 4vw, 1.1rem)" }}>
                Contact Us On
              </h4>
              <div style={{ display: "flex", gap: "clamp(8px, 2vw, 10px)" }}>
                <a
                  href="https://wa.me/+923235019856"
                  className="btn btn-outline whatsapp-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{backgroundColor:"green"}}
                >
                  <BsWhatsapp size={20} />
                </a>
                <a
                  href="mailto:tmining93@gmail.com"
                  className="btn btn-outline email-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MdEmail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal">
          <div
            className="card contact-card"
            style={{ padding: "clamp(12px, 3vw, 16px)", borderRadius: "12px" }}
          >
            <div className="body">
              <h3 style={{ margin: "0 0 1rem", fontSize: "clamp(1.25rem, 5vw, 1.5rem)" }}>
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit}>
                <div
                  style={{
                    display: "grid",
                    gap: "clamp(8px, 2vw, 12px)",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  }}
                >
                  <Field
                    label="Name *"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <Field
                    label="Company"
                    id="company"
                    name="company"
                    value={formState.company}
                    onChange={handleChange}
                  />
                  <Field
                    label="Email *"
                    id="email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                  <Field
                    label="Phone *"
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    error={errors.phone}
                  />
                </div>

                <div style={{ marginTop: "clamp(8px, 2vw, 12px)" }}>
                  <label htmlFor="product" style={{ fontSize: "clamp(0.9rem, 3.5vw, 1rem)" }}>
                    <strong>Product Interest</strong>
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formState.product}
                    onChange={handleChange}
                    style={selectStyle}
                  >
                    <option value="">Select a product</option>
                    <option value="soapstone">Soapstone Powder</option>
                    <option value="talcum">Talcum Powder</option>
                    <option value="carbonate">Calcium Carbonate</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div style={{ marginTop: "clamp(8px, 2vw, 12px)" }}>
                  <label htmlFor="message" style={{ fontSize: "clamp(0.9rem, 3.5vw, 1rem)" }}>
                    <strong>Message *</strong>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.message && <div className="error-message">{errors.message}</div>}
                </div>

                <button
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "clamp(8px, 2vw, 12px)" }}
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

                {successMessage && (
                  <div className="mt-4 success-message">{successMessage}</div>
                )}
                {errorMessage && <div className="mt-4 error-message">{errorMessage}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        :root {
          --bg-color-light: #f5f5f5;
          --text-color-light: #333;
          --bg-color-dark: #121212;
          --text-color-dark: #ffffff;
        }
        .contact-section {
          background: var(--bg-color-light);
          color: var(--text-color-light);
          padding: clamp(2rem, 5vw, 3rem) 0;
          transition: background 0.3s, color 0.3s;
        }
        [data-theme="dark"] .contact-section {
          background: var(--bg-color-dark);
          color: var(--text-color-dark);
        }
        .contact-section .section-title {
          color: #2563eb;
        }
        [data-theme="dark"] .contact-section .section-title {
          color: #60a5fa;
        }
        .contact-section .muted {
          color: #666;
        }
        [data-theme="dark"] .contact-section .muted {
          color: #d1d5db;
        }
        .contact-card {
          background: white;
          color: #111827;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        [data-theme="dark"] .contact-card {
          background: #111827;
          color: #f3f4f6;
        }
        .contact-info-icon {
          width: clamp(36px, 10vw, 48px);
          height: clamp(36px, 10vw, 48px);
          border-radius: 999px;
          background: #dbeafe;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(1.2rem, 4vw, 1.5rem);
        }
        [data-theme="dark"] .contact-info-icon {
          background: #1e3a8a;
        }
        .whatsapp-btn {
          background-color: #25D366;
          border: 1px solid #d1d5db;
          padding: clamp(6px, 2vw, 8px);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        [data-theme="dark"] .whatsapp-btn {
          border-color: #4b5563;
        }
        .email-btn {
          border: 1px solid #d1d5db;
          padding: clamp(6px, 2vw, 8px);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        [data-theme="dark"] .email-btn {
          border-color: #4b5563;
        }
        .success-message {
          color: #16a34a;
          text-align: center;
          font-size: clamp(0.85rem, 3.5vw, 0.95rem);
        }
        [data-theme="dark"] .success-message {
          color: #22c55e;
        }
        .error-message {
          color: #dc2626;
          text-align: center;
          font-size: clamp(0.8rem, 3.5vw, 0.9rem);
          margin-top: 4px;
        }
        [data-theme="dark"] .error-message {
          color: #ef4444;
        }
        .btn-primary {
          background: #2563eb;
          color: white;
          border: none;
          padding: clamp(8px, 2vw, 10px);
          border-radius: 8px;
          cursor: pointer;
          font-size: clamp(0.9rem, 4vw, 1rem);
        }
        [data-theme="dark"] .btn-primary {
          background: #60a5fa;
        }
        .btn-primary:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }
        .field-container {
          position: relative;
        }
        .field-error {
          border-color: #dc2626 !important;
        }
        [data-theme="dark"] .field-error {
          border-color: #ef4444 !important;
        }
        .reveal {
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .reveal.animate {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        @media (max-width: 768px) {
          .container {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .contact-card {
            padding: 0.75rem;
          }
          .btn-primary {
            padding: 0.75rem;
          }
        }
        @media (max-width: 480px) {
          .contact-section {
            padding: 1.5rem 0;
          }
          .contact-card {
            padding: 0.5rem;
          }
          .field-container input,
          .field-container textarea,
          .field-container select {
            padding: 0.5rem;
            font-size: clamp(0.85rem, 3.5vw, 0.95rem);
          }
          .whatsapp-btn,
          .email-btn {
            padding: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
}

function ContactInfo({ icon, title, details }: { icon: string; title: string; details: string }) {
  return (
    <div style={{ display: "flex", gap: "clamp(8px, 2vw, 12px)" }}>
      <div className="contact-info-icon">{icon}</div>
      <div>
        <h4 style={{ margin: "0 0 0.2rem", fontSize: "clamp(1rem, 4vw, 1.1rem)" }}>
          {title}
        </h4>
        <p
          className="muted"
          style={{ margin: 0, fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)" }}
        >
          {details}
        </p>
      </div>
    </div>
  );
}

function Field({ label, id, type = "text", name, value, onChange, error }: any) {
  return (
    <div className="field-container">
      <label htmlFor={id} style={{ fontSize: "clamp(0.9rem, 3.5vw, 1rem)" }}>
        <strong>{label}</strong>
      </label>
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        style={{ ...inputStyle, ...(error ? { borderColor: "#dc2626" } : {}) }}
        className={error ? "field-error" : ""}
      />
      {error && <div className="error-message">{error}</div>}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "clamp(0.5rem, 2vw, 0.7rem) clamp(0.7rem, 2vw, 0.9rem)",
  border: "1px solid #d1d5db",
  borderRadius: 12,
  outline: "none",
  background: "white",
  color: "#111827",
  fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)",
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  appearance: "none",
};