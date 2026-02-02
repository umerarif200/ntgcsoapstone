import React from 'react';
import { motion } from 'framer-motion';

interface Product {
  name: string;
  image: string;
  alt: string;
  description: string;
  badges: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export default function Products() {
  const products: Product[] = [
    {
      name: 'Soapstone-Talc Powder',
      image: '/images/soapstone.jpg',
      alt: 'Soapstone powder',
      description:
        'High purity soapstone (talc) powder for ceramics, paint, paper, and plastic industries. Available in various mesh sizes.',
      badges: ['Industrial Grade', 'Cosmetic Grade', 'Food Grade'],
    },
    {
      name: 'Phosphate Powder',
      image: '/images/phosphatep.jpg',
      alt: 'Phosphate powder',
      description:
        'Premium phosphate powder used in fertilizers, animal feed, and various industrial applications. High solubility and consistent quality.',
      badges: ['Fertilizer Grade', 'Industrial Grade', 'High Purity'],
    },
    {
      name: 'Calcium Carbonate Powder',
      image: '/images/calciumcarbonate.jpg',
      alt: 'Calcium carbonate powder',
      description:
        'Finely ground calcium carbonate powder for use in construction, agriculture, pharmaceuticals, and industrial applications. Offers high brightness and purity.',
      badges: ['High Brightness', 'Pharmaceutical Grade', 'Industrial Grade'],
    },
  ];

  return (
    <section className="section products-section">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Our Premium Products
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="muted max-w-2xl mx-auto text-lg"
          >
            We offer a range of mineral powders tailored to meet diverse
            industrial and personal care needs.
          </motion.p>
        </motion.div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>

      <style>{`
        .products-section {
          background: var(--bg-color-light);
          color: var(--text-color-light);
          padding: 4rem 0;
        }
        [data-theme="dark"] .products-section {
          background: var(--bg-color-dark);
          color: var(--text-color-dark);
        }
        .section-title {
          font-size: 2.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #2563eb;
        }
        [data-theme="dark"] .section-title {
          color: #60a5fa;
        }
        .muted {
          color: #666;
        }
        [data-theme="dark"] .muted {
          color: #d1d5db;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        .product-card {
          background: white;
          color: #111827;
          border-radius: 8px;
          padding: 16px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        [data-theme="dark"] .product-card {
          background: #1f2937;
          color: #f3f4f6;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
        .product-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: 8px;
        }
        .product-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 12px 0 0;
          text-align: center;
        }
        .product-description {
          margin-top: 12px;
        }
        .product-description p {
          font-size: 1rem;
          margin-bottom: 12px;
          color: #374151;
        }
        [data-theme="dark"] .product-description p {
          color: #d1d5db;
        }
        .badge {
          display: inline-block;
          background: #dbeafe;
          color: #2563eb;
          padding: 4px 12px;
          border-radius: 12px;
          margin: 4px;
          font-size: 0.875rem;
        }
        [data-theme="dark"] .badge {
          background: #1e3a8a;
          color: #93c5fd;
        }
        @media (max-width: 768px) {
          .product-card {
            padding: 12px;
          }
          .product-card img {
            height: 200px;
          }
          .product-description p {
            font-size: 0.9rem;
          }
        }
        @media (max-width: 480px) {
          .product-card {
            padding: 10px;
          }
          .product-card img {
            height: 180px;
          }
          .product-card h3 {
            font-size: 1.1rem;
          }
          .product-description p {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </section>
  );
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <motion.div variants={itemVariants} className="product-card">
      <img src={product.image} alt={product.alt} />
      <h3>{product.name}</h3>
      <div className="product-description">
        <p>{product.description}</p>
        <div>
          {product.badges.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};