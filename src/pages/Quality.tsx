import useScrollReveal from "../hooks/useScrollReveal";

export default function Quality() {
  useScrollReveal();
  const steps = [
    { n: 1, title: "Raw Material Selection", desc: "Only premium quality mineral deposits are selected from our carefully audited mines." },
    { n: 2, title: "Advanced Processing", desc: "Modern milling and micronization techniques ensure consistent particle size distribution." },
    { n: 3, title: "Laboratory Testing", desc: "Every batch undergoes rigorous testing for purity, brightness, particle size, and other parameters." },
    { n: 4, title: "PSW Certification", desc: "Our products meet Pakistan Single Window (PSW) standards for trade compliance and streamlined processes." },
    { n: 5, title: "Packaging & Dispatch", desc: "Products are packed in moisture-proof, contamination-free packaging and dispatched under strict quality supervision." },
  ];

  const certs = [
    { title: "Pakistan Single Window (PSW)", sub: "Trade Compliance" },
  ];

  return (
    <section className="section quality-section">
      <div className="container" style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "1fr" }}>
        <div className="reveal">
          <div className="card card-hover">
            <div className="body">
              <h3 className="section-title">Quality Control Process</h3>
              <div style={{ display: "grid", gap: "1rem", marginTop: "0.75rem" }}>
                {steps.map((s, i) => (
                  <div key={s.n} className="reveal" style={{ display: "flex", gap: "0.75rem", animationDelay: `${0.2 * (i + 1)}s` }}>
                    <div
                      style={{
                        minWidth: "2.5rem",
                        height: "2.5rem",
                        background: "var(--brand, #2563eb)",
                        color: "#fff",
                        borderRadius: "999px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                      }}
                    >
                      {s.n}
                    </div>
                    <div>
                      <h4 style={{ margin: "0 0 0.2rem", fontWeight: 600 }}>{s.title}</h4>
                      <p className="muted" style={{ margin: 0 }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="reveal">
          <div className="card card-hover cert-card">
            <div className="body" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <h3 className="section-title">Certifications & Standards</h3>
              <p className="muted mb-4">We are proud to maintain the following certifications that demonstrate our commitment to quality and safety.</p>
              <div className="grid" style={{ gridTemplateColumns: "1fr", gap: "1rem", width: "100%", justifyItems: "center" }}>
                {certs.map((c, i) => (
                  <div key={i} className="card card-hover reveal" style={{ textAlign: "center", animationDelay: `${0.2 * (i + 1)}s`, marginBottom: "1.25rem" }}>
                    <div className="body">
                      <div
                        style={{
                          width: "4rem",
                          height: "4rem",
                          margin: "0 auto 0.5rem",
                          borderRadius: "999px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        className="cert-icon"
                      >
                        <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-block">
                          <img
                            src="https://www.psw.gov.pk/psw/logo.png"
                            alt="Pakistan Single Window Logo"
                            style={{ maxWidth: "3.75rem", height: "auto", backgroundColor: "black" }}
                          />
                        </a>
                      </div>
                      <h4 style={{ margin: "0 0 0.2rem", fontWeight: 600 }}>{c.title}</h4>
                      <div className="muted" style={{ fontSize: "0.85rem" }}>{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="psw-content mt-4 text-center" style={{ marginTop: "1.25rem" }}>
                <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-block">
                  <img
                    src="https://www.psw.gov.pk/psw/logo.png"
                    alt="Pakistan Single Window Logo"
                    className="theme-img"
                    style={{ maxWidth: "9.375rem", height: "auto", marginTop: "1rem", backgroundColor: "black" }}
                  />
                </a>
                <p
                  style={{
                    color: "var(--text-color)",
                    fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)",
                    textAlign: "center",
                    marginTop: "1rem",
                  }}
                >
                  At New Tanawal Grinding Company, we leverage the{" "}
                  <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: "var(--accent-color)" }}>
                    Pakistan Single Window (PSW)
                  </a>{" "}
                  to streamline our import, export, and transit processes. PSW’s integrated digital platform allows us to submit standardized information and documents through a single entry point, reducing time and costs while ensuring compliance with regulatory requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .quality-section {
          background: var(--bg-color-light);
          color: var(--text-color-light);
          padding: 2rem 0;
          overflow: hidden;
        }
        [data-theme="dark"] .quality-section {
          background: var(--bg-color-dark);
          color: var(--text-color-dark);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          display: grid;
          gap: 1.5rem;
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .container {
            grid-template-columns: 1fr 1fr;
          }
        }
        .reveal {
          opacity: 0;
          transform: translateY(20px) scale(0.98);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .reveal.animate {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .card {
          border-radius: 8px;
          padding: 1rem;
          background: white;
          color: #111827;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }
        [data-theme="dark"] .card {
          background: #1f2937;
          color: #f3f4f6;
        }
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .card-hover:hover {
          transform: scale(1.05) translateY(-3px) rotate(0.5deg);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
        }
        .card-hover:not(:hover) {
          transform: scale(1) translateY(0) rotate(0);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .section-title {
          font-size: clamp(1.25rem, 4vw, 1.5rem);
          font-weight: bold;
          margin-bottom: 0.75rem;
          color: #2563eb;
        }
        [data-theme="dark"] .section-title {
          color: #60a5fa;
        }
        .muted {
          color: #666;
          font-size: clamp(0.8rem, 3.5vw, 0.9rem);
        }
        [data-theme="dark"] .muted {
          color: #d1d5db;
        }
        .cert-card {
          background: #eef2ff;
        }
        [data-theme="dark"] .cert-card {
          background: #374151;
        }
        .cert-icon {
          background: #dbeafe;
        }
        [data-theme="dark"] .cert-icon {
          background: #1e3a8a;
        }
        .psw-content img {
          transition: transform 0.3s ease;
        }
        .psw-content img:hover {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .container {
            grid-template-columns: 1fr;
            padding: 0 0.5rem;
          }
          .card {
            padding: 0.75rem;
          }
          .card-hover:hover {
            transform: scale(1.03) translateY(-3px) rotate(0.5deg);
          }
          .section-title {
            font-size: clamp(1.125rem, 4vw, 1.25rem);
          }
          .psw-content img {
            max-width: 7.5rem;
          }
          .psw-content p {
            font-size: clamp(0.8rem, 3.5vw, 0.9rem);
          }
       46
        @media (max-width: 480px) {
          .quality-section {
            padding: 1.5rem 0;
          }
          .card {
            padding: 0.5rem;
          }
          .psw-content img {
            max-width: 6.25rem;
          }
          .psw-content p {
            font-size: clamp(0.75rem, 3.5vw, 0.85rem);
          }
          .reveal {
            transform: translateY(10px) scale(0.98);
          }
          .reveal.animate {
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </section>
  );
}