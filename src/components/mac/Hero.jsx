import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PAGES } from "./links";

// Same hero images the site used before.
const SLIDES = ["/heroImages/hero1.png", "/heroImages/hero2.png", "/heroImages/hero3.png", "/heroImages/hero4.png"];

const CTAS = [
  { name: "Register Now", href: PAGES.registrationFee, primary: true },
  { name: "Submit Paper", href: PAGES.registrationLink },
  { name: "Contact Us", href: PAGES.contact },
];

// Full-width image slider with the conference title over it.
export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden bg-[color:var(--mac-primary-dark)]"
      style={{ height: "clamp(400px, 52vw, 580px)" }}
      aria-label="MAC 2027"
    >
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: i === index ? 1 : 0 }}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,42,99,0.10) 0%, rgba(8,42,99,0.25) 45%, rgba(8,42,99,0.70) 100%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-[9%] px-4 text-center">
        <h1 className="mac-hero-title text-[22px] sm:text-[34px] lg:text-[44px] leading-tight">
          4th International Conference on Microwave, Antenna and Communication (MAC-2027)
        </h1>
        <p
          className="mac-hero-title mt-2 text-[14px] sm:text-[20px] lg:text-[26px] font-semibold"
          style={{ color: "#ffd1e3" }}
        >
          April 16–18, 2027 | NIT Jalandhar, Punjab, India
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {CTAS.map((c) => (
            <Link
              key={c.name}
              to={c.href}
              className="mac-font-heading text-[15px] sm:text-[17px] font-semibold px-5 py-2.5 rounded-md shadow-lg transition-transform hover:-translate-y-0.5"
              style={
                c.primary
                  ? { background: "var(--mac-accent)", color: "#fff" }
                  : { background: "rgba(255,255,255,0.12)", color: "#fff", border: "1px solid rgba(255,255,255,0.45)" }
              }
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">
        {SLIDES.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className="h-1.5 rounded-full transition-all"
            style={{
              width: i === index ? 28 : 12,
              background: i === index ? "var(--mac-accent-light)" : "rgba(255,255,255,0.6)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
