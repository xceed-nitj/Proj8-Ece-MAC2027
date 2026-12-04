import { Link } from "react-router-dom";

// Blue framed call-out box in the sidebar ("About ... / CLICK HERE →").
export default function InfoBox({ title, href }) {
  return (
    <div className="p-2.5" style={{ background: "var(--mac-primary-2)" }}>
      <div className="border border-white/80 px-4 py-5 text-center">
        <h3 className="mac-font-heading text-[22px] font-semibold uppercase leading-tight text-white">{title}</h3>
        <div className="mac-rule my-3 mx-2" style={{ background: "linear-gradient(90deg, #ffffff, var(--mac-accent-light))" }} />
        <Link to={href} className="inline-flex items-center gap-1 text-white/95 hover:text-white uppercase text-[15px] hover:underline">
          Click Here <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
