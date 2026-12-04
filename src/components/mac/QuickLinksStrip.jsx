import { Link } from "react-router-dom";
import { PAGES, useSpeakersHref } from "./links";

// Row of call-to-action buttons above the footer.
export default function QuickLinksStrip({ confid }) {
  const speakersHref = useSpeakersHref(confid);
  const links = [
    { name: "Call for Papers", href: PAGES.tracks },
    { name: "Register Now", href: PAGES.registrationFee },
    { name: "Submit Paper", href: PAGES.registrationLink },
    { name: "Keynote Speakers", href: speakersHref },
    { name: "Contact Us", href: PAGES.contact },
  ];
  return (
    <div style={{ background: "var(--mac-tint)" }}>
      <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-around gap-3">
        {links.map((l) => (
          <Link
            key={l.name}
            to={l.href}
            className="mac-font-heading text-white text-[17px] font-semibold px-3 py-4 rounded-md shadow transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--mac-accent)" }}
          >
            {l.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
