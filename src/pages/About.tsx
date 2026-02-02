
import useScrollReveal from "../hooks/useScrollReveal";

export default function AboutPage() {
  useScrollReveal();

  return (
    <section
      className="section"
      style={{
        background: "var(--bg-color)",
        color: "var(--text-color)",
        minHeight: "100vh",
        padding: "2rem 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
        }}
      >
        <div className="reveal">
          <h1
            className="logo text-center"
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2rem)",
              fontWeight: "bold",
              marginBottom: "0.5rem",
              color: "var(--accent-color)",
              width: "100%",
              textAlign: "center"
            }}
          >
            About US!
          </h1>
          <h2
            className="font-extrabold"
            style={{
              fontSize: "clamp(1.75rem, 6vw, 2.25rem)",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}
          >
            New Tanawal Grinding Company 
          </h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "clamp(0.9rem, 4vw, 1rem)",
              textAlign: "center",
            }}
          >
            Deals in: Soapstone/Talcum Powder, Carbonate Powder
          </p>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "clamp(0.9rem, 4vw, 1rem)",
              textAlign: "center",
            }}
          >
            Serving for over 40 years. We own mines in Sherwan. Founded with a
            commitment to excellence, we specialize in high-quality mineral
            powders, serving industries worldwide with state-of-the-art processing
            facilities.
          </p>
          <div
            className="grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1rem",
              marginTop: "1rem",
            }}
          >
            {[
              { icon: "🏭", title: "Manufacturing", desc: "Over 40 years of expertise." },
              { icon: "💡", title: "Innovation", desc: "Continuous improvement through cutting-edge technology." },
              { icon: "⚖️", title: "Quality", desc: "Meeting international standards." },
              { icon: "📞", title: "Support", desc: "24/7 customer service." },
            ].map((f, i) => (
              <div
                key={i}
                className="card card-hover reveal"
                style={{
                  padding: "1rem",
                  animationDelay: `${0.2 * (i + 1)}s`,
                  background: "var(--card-bg)",
                  borderRadius: "8px",
                }}
              >
                <div
                  className="body"
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "center",
                  }}
                >
                  <div style={{ fontSize: "clamp(1.2rem, 4vw, 1.3rem)" }}>
                    {f.icon}
                  </div>
                  <div>
                    <h4
                      style={{
                        margin: "0 0 0.2rem",
                        fontWeight: 600,
                        fontSize: "clamp(1rem, 4vw, 1.1rem)",
                      }}
                    >
                      {f.title}
                    </h4>
                    <p
                      className="muted"
                      style={{
                        margin: 0,
                        fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)",
                        color: "var(--muted-text)",
                      }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="container text-center py-6 reveal"
        style={{ animationDelay: "0.6s" }}
      >
        <p
          className="muted"
          style={{
            color: "var(--muted-text)",
            fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)",
            marginBottom: "0.5rem",
          }}
        >
          Factory: G.T. Road District Haripur Pak, Plot #71 Phase & II Industrial
          Estate Hattar, District Haripur Pak
        </p>
        <p
          className="muted"
          style={{
            color: "var(--muted-text)",
            fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)",
            marginBottom: "0.5rem",
          }}
        >
          Director: Saeed Akhtar
        </p>
        <p
          className="muted"
          style={{
            color: "var(--muted-text)",
            fontSize: "clamp(0.85rem, 3.5vw, 0.95rem)",
          }}
        >
          Contact: tmining93@gmail.com | +923025611982, +923235019856
        </p>
      </div>

      {/* PSW Registration Content */}
      <div className="container text-center py-6 reveal" style={{ animationDelay: "0.8s" }}>
        <h1 className="text-xl md:text-2xl font-semibold mb-4 text-center" style={{ color: "var(--text-color)" }}>
          Proudly Registered with Pakistan Single Window (PSW)
          <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-block">
            <img
              src="https://www.psw.gov.pk/psw/logo.png"
              alt="Pakistan Single Window Logo"
              className="max-w-[150px] md:max-w-[180px] h-auto mt-4 theme-img"
              style={{backgroundColor:"black"}}
            />
          </a>
        </h1>
        <p
          className="md:text-lg mb-4"
          style={{
            color: "var(--text-color)",
            fontSize: "clamp(0.9rem, 4vw, 1rem)",
            textAlign: "center",
          }}
        >
          At New Tanawal Grinding Company, we leverage the{" "}
          <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: "var(--accent-color)" }}>
            Pakistan Single Window (PSW)
          </a>{" "}
          to streamline our import, export, and transit processes. PSW’s integrated digital platform allows us to submit standardized information and documents through a single entry point, reducing time and costs while ensuring compliance with regulatory requirements.
        </p>
      </div>

      <style>{`
        :root {
          --bg-color: #f5f5f5;
          --text-color: #333;
          --card-bg: #fff;
          --muted-text: #666;
          --accent-color: #007BFF;
        }
        [data-theme="dark"] {
          --bg-color: #121212;
          --text-color: #ffffff;
          --card-bg: #1e1e1e;
          --muted-text: #aaaaaa;
          --accent-color: #4dabf7;
        }
        .section {
          padding: clamp(2rem, 5vw, 3rem) 0;
          overflow: hidden;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 clamp(0.75rem, 3vw, 1rem);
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
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .card-hover:hover {
          transform: scale(1.05) translateY(-5px) rotate(1deg);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }
        .card-hover:not(:hover) {
          transform: scale(1) translateY(0) rotate(0);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .card {
          border-radius: 8px;
        }
        .psw-content img {
          transition: transform 0.3s ease;
        }
        .psw-content img:hover {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .card-hover:hover {
            transform: scale(1.03) translateY(-3px) rotate(0.5deg);
          }
          .container {
            padding: 0 0.5rem;
          }
          .psw-content img {
            max-width: 120px;
          }
          .psw-content p {
            font-size: 0.9rem;
          }
        }
        @media (max-width: 480px) {
          .section {
            padding: 1.5rem 0;
          }
          .container {
            padding: 0 0.5rem;
          }
          .card {
            padding: 0.75rem;
          }
          .psw-content img {
            max-width: 100px;
          }
          .psw-content p {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </section>
  );
}