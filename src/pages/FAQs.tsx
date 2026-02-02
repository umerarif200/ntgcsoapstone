import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const faqs = [
  {
    question: "How does soapstone-talc powder benefit ceramics production?",
    answer: "Soapstone-talc powder enhances glaze smoothness and firing stability, making it ideal for ceramics. It reduces cracking and improves finish quality.",
  },
  {
    question: "What purity levels can I expect from Soaptone powder?",
    answer: "Soapstone powder from New Tanawal Grinding Company typically achieves high purity levels, rigorously tested for consistency and quality.",
  },
  {
    question: "How should a procurement manager order bulk supplies?",
    answer: "Contact our team via WhatsApp or email to request a quote. We offer flexible batch sizes and timely delivery schedules tailored to your needs.",
  },
  {
    question: "Can rubber manufacturers customize talc blends?",
    answer: "Yes, we provide custom formulations to optimize rubber durability and processing. Consult our technical team for specific requirements.",
  },
  {
    question: "What quality checks are performed by your experts?",
    answer: "Our quality control team conducts particle size analysis, purity testing, and contamination checks to ensure consistent product excellence.",
  },
  {
    question: "How is Soapstone powder stored in pharmaceutical settings?",
    answer: "In pharmaceutical settings, soapstone powder is stored in airtight, opaque, or UV-resistant containers in a cool, dry, well-ventilated area to prevent moisture absorption, contamination, and degradation, ensuring compliance with strict regulatory standards.",
  },
];

export default function FAQs() {
  useScrollReveal();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section faqs">
      <div className="container">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 16 }}>
          <h2 style={{ marginBottom: 8 }}>Frequently Asked Questions</h2>
          <p style={{ opacity: 0.9, maxWidth: 600, margin: "0 auto" }}>Answers to common queries from professionals and industry partners.</p>
        </div>

        <div className="faq-grid" style={{ gap: 12 }}>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item reveal" style={{ marginBottom: 4 }}>
              <div
                className="faq-question"
                onClick={() => toggleFAQ(i)}
                style={{ cursor: "pointer", padding: "0.75rem", background: "rgba(255, 255, 255, 0.1)", borderRadius: "4px" }}
              >
                <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600 }}>{faq.question}</h3>
              </div>
              {activeIndex === i && (
                <div className="faq-answer" style={{ padding: "0.75rem 1rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "4px", marginTop: 4 }}>
                  <p style={{ margin: 0, fontSize: "0.85rem" }}>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faqs {
          background: var(--bg-color-dark);
          color: var(--text-color-dark);
          padding: 1.5rem 0;
        }
        [data-theme="light"] .faqs {
          background: var(--bg-color-light);
          color: var(--text-color-light);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .faq-grid {
          display: grid;
          gap: 12px;
        }
        .faq-item {
          margin-bottom: 4px;
          transition: all 0.3s ease;
        }
        .faq-question {
          transition: background 0.3s ease;
        }
        .faq-question:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        [data-theme="light"] .faq-question:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        .faq-answer {
          transition: all 0.3s ease;
        }
        h2 {
          font-size: 2rem;
          font-weight: bold;
        }
        p {
          font-size: 1rem;
        }
        @media (max-width: 768px) {
          .faq-grid {
            gap: 10px;
          }
          .faq-item {
            margin-bottom: 2px;
          }
          .faq-question, .faq-answer {
            padding: 0.5rem;
          }
          h2 {
            font-size: 1.5rem;
          }
          p {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
}