import { Link } from "react-router-dom";

const LINKS = [
  { name: "Call for Papers", href: "/69cc7e9d993a5edc16baf1c0" },
  { name: "Registration", href: "/69cc7eb5993a5edc16baf30e" },
  { name: "Keynote Speakers", href: "/69cc7ea8993a5edc16baf25a" },
  { name: "Contact Us", href: "/69cc7eaf993a5edc16baf2ca" },
];

// Row of call-to-action buttons above the footer.
export default function QuickLinksStrip() {
  return (
    <div style={{ background: "var(--mac-tint)" }}>
      <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-around gap-3">
        {LINKS.map((l) => (
          <Link
            key={l.href}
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
