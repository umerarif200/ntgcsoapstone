import useScrollReveal from "../hooks/useScrollReveal";

interface Industry {
  image: string;
  title: string;
  description: string;
}

const industries: Industry[] = [
  { image: "/images/paint.jpg", title: "Paint Industry", description: "Our mineral powders are used in high-quality paints and coatings for smooth finish and durability." },
  { image: "/images/soap.png", title: "Soap & Personal Care", description: "Used in soaps, detergents, and personal care products for softness, texture, and consistency." },
  { image: "/images/paper.jpg", title: "Paper Industry", description: "Enhances paper brightness, opacity, and print quality when used in paper and cardboard production." },
  { image: "/images/cosmetics.jpg", title: "Cosmetic Industry", description: "Our powders are used in cosmetics like powders, blushes, and foundations for smooth texture and safety." },
  { image: "/images/babyp.jpg", title: "Baby Products Industry", description: "Used in baby powders and skin care products for gentle texture, safety, and absorbency." },
  { image: "/images/rubber.jpg", title: "Rubber Industry", description: "Improves strength, texture, and processing of rubber products such as tires, seals, and mats." },
  { image: "/images/Pharmaceuticals.jpg", title: "Pharmaceutical Industry", description: "Our mineral powders are used as excipients in tablets, capsules, and other pharma formulations for purity and stability." },
  { image: "/images/Plastic.png", title: "Plastic Industry", description: "Enhances plastic products’ durability, texture, and processing in items like pipes, containers, and packaging." },
  { image: "/images/clothing.jpg", title: "Clothing Industry Additive", description: "Used in fabric finishing, softening, and coating processes for enhanced texture and durability of textiles." },
  { image: "/images/food.jpg", title: "Food Industry Additive", description: "Safe mineral powders used as anti-caking agents, stabilizers, and nutritional supplements in food products." },
  { image: "/images/construction.jpg", title: "Construction Industry Powder", description: "Enhances the strength, texture, and workability of cement, plaster, and other construction materials." },
  { image: "/images/ceramic.jpg", title: "Ceramics Industry", description: "Used in ceramic tiles, sanitary ware, and pottery for smooth texture, whiteness, and durability." },
];

export default function Industries() {
  useScrollReveal();

  return (
    <section className="section industries-section">
      <div className="container">
        <div className="reveal text-center mb-6">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="muted max-w-xl mx-auto" style={{ fontSize: "17px" }}>
            Our mineral powders are trusted by leading companies across diverse industries.
          </p>
        </div>

        <div className="grid industries-grid">
          {industries.map((industry, i) => (
            <div key={i} className="card reveal industry-card">
              <div className="body">
                <div className="image-wrapper">
                  <img src={industry.image} alt={industry.title} />
                </div>
                <h4>{industry.title}</h4>
                <p>{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .industries-section {
          background: var(--bg-color-light);
          color: var(--text-color-light);
        }
        [data-theme="dark"] .industries-section {
          background: var(--bg-color-dark);
          color: var(--text-color-dark);
        }
        .industries-section .section-title {
          color: #2563eb;
        }
        [data-theme="dark"] .industries-section .section-title {
          color: #60a5fa;
        }
        .industries-section .muted {
          color: black;
        }
        [data-theme="dark"] .industries-section .muted {
          color: #d1d5db;
        }
        .industry-card {
          text-align: center;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          background: white;
          color: #111827;
        }
        [data-theme="dark"] .industry-card {
          background: #1f2937;
          color: #f3f4f6;
        }
        .industry-card:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
        }
        .image-wrapper {
          overflow: hidden;
          border-radius: 8px;
          margin-bottom: 12px;
        }
        .image-wrapper img {
          width: 100%;
          height: 140px;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .industry-card:hover img {
          transform: scale(1.1);
        }
        .industry-card h4 {
          margin: 0 0 8px;
        }
        .industry-card p {
          font-size: 0.9rem;
        }
        .industries-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
        }
      `}</style>
    </section>
  );
}