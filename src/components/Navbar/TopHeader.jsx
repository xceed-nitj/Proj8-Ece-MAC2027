import { Link } from "react-router-dom";

// White logo band above the menu bar: NITJ logo | conference lockup | MNNIT Allahabad logo.
export default function TopHeader() {
  return (
    <div className="bg-white mac-font-body">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex justify-start sm:justify-center">
          <img
            src="/logo.png"
            alt="Dr B R Ambedkar National Institute of Technology Jalandhar"
            className="h-14 sm:h-20 lg:h-[104px] w-auto object-contain"
          />
        </div>

        <Link to="/" className="flex flex-col items-center select-none" aria-label="MAC 2027 home">
          <span
            className="hidden sm:block text-[11px] lg:text-[13px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: "var(--mac-primary-2)" }}
          >
            4th International Conference on
          </span>
          <div className="flex items-end gap-2 lg:gap-3 leading-none">
            <span
              className="mac-font-heading font-bold text-[44px] sm:text-[64px] lg:text-[84px] leading-[0.85]"
              style={{ color: "var(--mac-primary-dark)", letterSpacing: "0.02em" }}
            >
              MAC
            </span>
            <span className="flex flex-col items-start pb-0.5">
              <span
                className="mac-font-heading font-semibold text-[12px] sm:text-[16px] lg:text-[20px]"
                style={{ color: "var(--mac-accent)" }}
              >
                16<sup>th</sup>–18<sup>th</sup> APR
              </span>
              <span
                className="mac-font-heading font-bold text-[26px] sm:text-[38px] lg:text-[48px] leading-[0.9]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.6px var(--mac-accent)",
                  letterSpacing: "0.04em",
                }}
              >
                2027
              </span>
            </span>
          </div>
          <span
            className="hidden sm:block mt-1 text-[10px] lg:text-[12px] font-semibold tracking-[0.12em] uppercase"
            style={{ color: "var(--mac-primary)" }}
          >
            Microwave · Antenna · Communication
          </span>
        </Link>

        <div className="flex justify-end sm:justify-center">
          <img
            src="/MNIT_logo.png"
            alt="Motilal Nehru National Institute of Technology Allahabad"
            className="h-14 sm:h-20 lg:h-[104px] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
