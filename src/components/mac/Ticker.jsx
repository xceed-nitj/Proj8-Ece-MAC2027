import { Link } from "react-router-dom";
import useConfData from "../../useConfData";

const DEFAULT_TEXT =
  "Welcome to MAC-2027 — 4th International Conference on Microwave, Antenna and Communication, 16th–18th April 2027, NIT Jalandhar";

// Scrolling announcement strip. Uses the conference announcements from the
// backend; falls back to a welcome line when there are none.
export default function Ticker({ confid }) {
  const { data } = useConfData(`announcements/conf/${confid}`);
  const items = Array.isArray(data)
    ? data.filter((a) => !a.hidden && a.title).sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))
    : [];

  const entries = items.length
    ? items.map((a) => ({ key: a._id, text: a.title, isNew: a.new, href: a.link || `/news/${a._id}` }))
    : [{ key: "default", text: DEFAULT_TEXT }];

  const renderRun = (suffix) =>
    entries.map((e) => {
      const content = (
        <>
          {e.isNew && (
            <span className="mr-2 rounded px-1.5 py-0.5 text-[11px] font-bold text-white align-middle" style={{ background: "var(--mac-accent)" }}>
              NEW
            </span>
          )}
          {e.text}
        </>
      );
      const cls = "mx-10 inline-flex items-center";
      if (!e.href) return <span key={e.key + suffix} className={cls}>{content}</span>;
      return /^https?:\/\//i.test(e.href) ? (
        <a key={e.key + suffix} href={e.href} target="_blank" rel="noopener noreferrer" className={cls + " hover:underline"}>{content}</a>
      ) : (
        <Link key={e.key + suffix} to={e.href} className={cls + " hover:underline"}>{content}</Link>
      );
    });

  return (
    <div className="mac-marquee overflow-hidden" style={{ background: "var(--mac-tint-2)" }} aria-label="Announcements">
      <div className="py-4 mac-font-heading text-[20px] font-medium" style={{ color: "var(--mac-accent)" }}>
        <div className="mac-marquee-track">
          <div className="flex">{renderRun("-a")}</div>
          <div className="flex" aria-hidden="true">{renderRun("-b")}</div>
        </div>
      </div>
    </div>
  );
}
