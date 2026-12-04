import { Link } from "react-router-dom";
import { PAGES } from "./links";

const LEFT = [
  { src: "/logo.png", alt: "Dr B R Ambedkar NIT Jalandhar", cls: "h-10 sm:h-14 lg:h-[72px]" },
  { src: "/MNIT_logo.png", alt: "MNNIT Allahabad", cls: "h-10 sm:h-14 lg:h-[72px]" },
];
const RIGHT = [
  { src: "/ieee.png", alt: "IEEE Delhi Section", cls: "h-7 sm:h-9 lg:h-[46px]" },
  { src: "/IEEE_student_branch.png", alt: "IEEE NITJ Student Branch", cls: "h-6 sm:h-8 lg:h-[42px]" },
];

const Logos = ({ logos }) =>
  logos.map((l) => <img key={l.src} src={l.src} alt={l.alt} className={`${l.cls} w-auto object-contain`} />);

// Band under the hero: institute logos | "Organized by" line + Call for
// Papers link | IEEE logos. On phones the logos share one row and the text
// sits beneath them.
export default function PartnerStrip() {
  const text = (
    <div className="text-center">
      <p className="text-[13px] sm:text-[15px] font-semibold" style={{ color: "var(--mac-primary)" }}>
        Organized by Dept. of Electronics &amp; Communication Engineering, NIT Jalandhar
      </p>
      <Link
        to={PAGES.tracks}
        className="mt-1 inline-block mac-font-heading text-[15px] font-semibold hover:underline"
        style={{ color: "var(--mac-accent)" }}
      >
        Call for Papers →
      </Link>
    </div>
  );

  return (
    <div className="bg-white border-b border-slate-200">
      {/* Desktop / tablet */}
      <div className="hidden md:flex max-w-[1440px] mx-auto px-6 lg:px-10 py-3 items-center justify-between gap-6">
        <div className="flex items-center gap-3 lg:gap-5 flex-shrink-0">
          <Logos logos={LEFT} />
        </div>
        {text}
        <div className="flex items-center gap-3 lg:gap-5 flex-shrink-0">
          <Logos logos={RIGHT} />
        </div>
      </div>

      {/* Phone */}
      <div className="md:hidden px-4 py-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Logos logos={LEFT} />
          <Logos logos={RIGHT} />
        </div>
        {text}
      </div>
    </div>
  );
}
