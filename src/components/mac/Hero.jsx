import { useEffect, useState } from "react";

const SLIDES = ["/img1.jpg", "/ece2.jpg", "/img2.jpg", "/img3.jpg", "/ece1.jpeg"];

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
      style={{ height: "clamp(320px, 52vw, 560px)" }}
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

      <div className="absolute inset-x-0 bottom-[12%] px-4 text-center">
        <h1 className="mac-hero-title text-[22px] sm:text-[34px] lg:text-[44px] leading-tight">
          4th International Conference on Microwave, Antenna and Communication (MAC-2027)
        </h1>
        <p
          className="mac-hero-title mt-2 text-[14px] sm:text-[20px] lg:text-[26px] font-semibold"
          style={{ color: "#ffd1e3" }}
        >
          16th – 18th April 2027 | Dr B R Ambedkar NIT Jalandhar, Punjab, India
        </p>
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
