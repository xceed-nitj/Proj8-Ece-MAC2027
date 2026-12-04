import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSpeakersHref } from "./links";
import useConfData, { resolveAsset } from "../../useConfData";

// Sidebar carousel: one keynote speaker at a time, round photo + name.
export default function SpeakerCarousel({ confid }) {
  const { data, apiUrl, loading } = useConfData(`speakers/conference/${confid}`);
  const speakers = Array.isArray(data)
    ? [...data].sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))
    : [];
  const [index, setIndex] = useState(0);
  const count = speakers.length;
  const speakersHref = useSpeakersHref(confid);

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 3500);
    return () => clearInterval(id);
  }, [count]);

  if (loading) {
    return <div className="mx-auto h-40 w-40 rounded-full bg-slate-200 animate-pulse" />;
  }
  if (!count) {
    return <p className="text-center text-slate-500 italic py-6">Speakers will be announced soon.</p>;
  }

  const s = speakers[index % count];
  const go = (d) => setIndex((i) => (i + d + count) % count);
  const card = (
    <>
      <div className="mx-auto h-40 w-40 rounded-full bg-white p-1.5 shadow-lg ring-1 ring-slate-200">
        {s.ImgLink ? (
          <img src={resolveAsset(s.ImgLink, apiUrl)} alt={s.Name} className="h-full w-full rounded-full object-cover" />
        ) : (
          <div className="h-full w-full rounded-full flex items-center justify-center mac-font-heading text-4xl text-white" style={{ background: "var(--mac-primary-2)" }}>
            {s.Name?.[0]}
          </div>
        )}
      </div>
      <p className="mt-3 font-semibold text-slate-800">{s.Name}</p>
      {(s.Designation || s.Institute) && (
        <p className="text-[13px] text-slate-500 leading-snug px-4">
          {[s.Designation, s.Institute].filter(Boolean).join(", ")}
        </p>
      )}
    </>
  );

  return (
    <div className="relative text-center">
      {s.ProfileLink ? (
        <a href={s.ProfileLink} target="_blank" rel="noopener noreferrer" className="block">{card}</a>
      ) : (
        <div>{card}</div>
      )}
      {count > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous speaker" className="absolute left-2 top-16 text-slate-400 hover:text-[color:var(--mac-accent)] text-2xl">‹</button>
          <button type="button" onClick={() => go(1)} aria-label="Next speaker" className="absolute right-2 top-16 text-slate-400 hover:text-[color:var(--mac-accent)] text-2xl">›</button>
          <div className="mt-3 flex justify-center gap-1.5">
            {speakers.map((sp, i) => (
              <button
                key={sp._id || i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${sp.Name}`}
                className="h-[3px] w-3 rounded-full"
                style={{ background: i === index % count ? "var(--mac-accent)" : "#cbd5e1" }}
              />
            ))}
          </div>
        </>
      )}
      <Link
        to={speakersHref}
        className="mt-4 inline-block text-sm font-semibold uppercase hover:underline"
        style={{ color: "var(--mac-accent)" }}
      >
        View All Speakers →
      </Link>
    </div>
  );
}
