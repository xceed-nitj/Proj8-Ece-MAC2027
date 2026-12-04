import { Link } from "react-router-dom";
import { PAGES } from "./links";

// Band under the hero: the two institute logos from the original site with
// its "Organized by" line and Call for Papers link between them.
export default function PartnerStrip() {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between gap-4">
        <img src="/logo.png" alt="Dr B R Ambedkar NIT Jalandhar" className="h-12 sm:h-[72px] w-auto object-contain" />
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
        <img src="/MNIT_logo.png" alt="MNNIT Allahabad" className="h-12 sm:h-[72px] w-auto object-contain" />
      </div>
    </div>
  );
}
