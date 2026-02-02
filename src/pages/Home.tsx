import { useEffect } from "react";
import { Link } from "react-router-dom";
import bgvideo from "./bg video.mp4"; // Assuming a lower resolution video for faster loading
import posterImage from "./bulding1.jpg"; // Fallback poster image
import About from "./About";
import Products from "./Products";
import Industries from "./Industries";
import Contact from "./Contact";

const Home: React.FC = () => {
  useEffect(() => {
    // Preload video to ensure instant playback
    const video = document.querySelector(".background-video") as HTMLVideoElement;
    if (video) {
      video.load(); // Force reload to ensure video is ready
      video.play().catch((error) => {
        console.error("Video playback failed:", error);
      });
    }

    // Reveal animations for elements
    const reveals = document.querySelectorAll(".reveal") as NodeListOf<HTMLElement>;
    reveals.forEach((el, index) => {
      el.classList.add("animate");
      el.style.animationDelay = `${index * 0.2}s`;
    });

    // Ripple effect for buttons
    const buttons = document.querySelectorAll(".btn") as NodeListOf<HTMLElement>;
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e: MouseEvent) => {
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");
        const rippleSecondary = document.createElement("span");
        rippleSecondary.classList.add("ripple-secondary");
        const diameter = Math.max(btn.clientWidth, btn.clientHeight);
        const radius = diameter / 2;
        const rect = btn.getBoundingClientRect();
        [ripple, rippleSecondary].forEach((el) => {
          el.style.width = el.style.height = `${diameter}px`;
          el.style.left = `${e.clientX - rect.left - radius}px`;
          el.style.top = `${e.clientY - rect.top - radius}px`;
          btn.appendChild(el);
          setTimeout(() => el.remove(), 800);
        });
      });
    });

    // Parallax and zoom effect for background video
    const handleScroll = () => {
      if (video) {
        const scrollY = window.scrollY;
        video.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + scrollY * 0.0002})`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="hero relative min-h-screen flex flex-col bg-gray-100">
        {/* Background Video */}
        <div className="video-wrapper absolute inset-0 overflow-hidden bg-black">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="background-video w-full h-full object-cover"
            preload="auto"
            poster={posterImage}
          >
            <source src={bgvideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Background Video Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-0 container mx-auto px-8 py-20 flex-grow flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Text */}
            <div className="hero-text text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight tracking-tight typing bg-gradient-to-r from-blue-400 via-yellow-400 to-orange-500 bg-clip-text text-white reveal">
                New Tanawal Grinding Company
              </h1>
              <h2 className="text-lg md:text-xl mb-8 max-w-lg mx-auto lg:mx-0 delay-200 text-white reveal">
                We are Manufacturers of Soapstone-Talc powder and phosphate.
              </h2>
              <div className="reveal flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 delay-400">
                <Link
                  to="/products"
                  className="btn btn-blue btn-outline relative overflow-hidden px-8 py-4 bg-gray-500 text-white rounded-sm font-semibold uppercase tracking-wider border-2 border-transparent transition-all duration-300 card-hover"
                >
                  Explore Products
                </Link>
                <Link
                  to="/contact"
                  className=" ml btn btn-outline relative overflow-hidden px-8 py-4 bg-gray-500 text-white rounded-sm font-semibold uppercase tracking-wider border-2 border-transparent transition-all duration-300 card-hover"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-reveal reveal">
        <Products />
        <Industries />
        <About />
        <Contact />
      </section>

      {/* Updated CSS with Enhanced Animations and PSW Content Styling */}
      <style>{`
        .hero {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .video-wrapper {
          position: absolute;
          inset: 0;
          z-index: 0;
          height: 100%;
          width: 100%;
        }
        .background-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.6;
          transition: transform 0.5s ease-out, scale 0.5s ease-out;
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
        .typing {
          animation: typingAnimation 3s steps(40, end) forwards, blinkCaret 0.75s step-end infinite;
          white-space: nowrap;
          overflow: hidden;
        }
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .card-hover:hover {
          transform: scale(1.1) translateY(-5px) rotate(1deg);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }
        .card-hover:not(:hover) {
          transform: scale(1) translateY(0) rotate(0);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease, rotate 0.3s ease;
        }
        .card {
          transition: transform 0.4s ease, box-shadow 0.4s ease, rotate 0.4s ease;
        }
        .card:hover {
          transform: scale(1.05) translateY(-10px) rotate(2deg);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
        }
        .card:not(:hover) {
          transform: scale(1) translateY(0) rotate(0);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.4s ease, box-shadow 0.4s ease, rotate 0.4s ease;
        }
        @keyframes revealAnimation {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes typingAnimation {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes blinkCaret {
          from, to { border-color: transparent; }
          50% { border-color: white; }
        }
        .ripple {
          position: absolute;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          transform: scale(0);
          animation: rippleAnimation 0.6s linear;
          pointer-events: none;
        }
        .ripple-secondary {
          position: absolute;
          background: rgba(59, 130, 246, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: rippleAnimationSecondary 0.8s linear;
          pointer-events: none;
        }
        @keyframes rippleAnimation {
          to { transform: scale(4); opacity: 0; }
        }
        @keyframes rippleAnimationSecondary {
          to { transform: scale(3.5); opacity: 0; }
        }
        .psw-content img {
          transition: transform 0.3s ease;
        }
        .psw-content img:hover {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .background-video {
            object-fit: cover;
            object-position: 50% 50%;
          }
          .hero-text {
            padding: 0 1rem;
          }
          .btn {
            width: 100%;
            text-align: center;
          }
          .typing {
            white-space: normal;
            border-right: none;
          }
          .hero-media img {
            max-width: 100%;
            height: auto;
          }
          .card-hover:hover, .card:hover {
            transform: scale(1.03) translateY(-5px) rotate(1deg);
          }
          .psw-content img {
            max-width: 120px;
          }
          .psw-content p {
            font-size: 0.9rem;
          }
        }
        @media (max-width: 480px) {
          .psw-content img {
            max-width: 100px;
          }
          .psw-content p {
            font-size: 0.85rem;
          }
        }
        .z-0 {
          z-index: 0;
        }
        /* Explore Products ENUMButton */
        .btn-primary {
          position: relative;
          overflow: hidden;
          padding: 1 teachrem 2rem;
          background: linear-gradient(to right, #2563eb, #3b82f6);
          color: white;
          border-radius: 25px;
          font-weight: 600;
          text-transform: uppercase;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        .btn-primary:hover {
          background: white;
          color: black;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }
        /* Contact Us Button */
        .btn-outline {
          position: relative;
          overflow: hidden;
          padding: 1rem 2rem;
          background: #6b7280;
          color: white;
          border-radius: 25px;
          font-weight: 600;
          text-transform: uppercase;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        .btn-outline:hover {
          background: white;
          color: black;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }
        .btn-blue {
          background: blue;
        }
      `}</style>
    </>
  );
};

export default Home;