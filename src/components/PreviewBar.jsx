import PropTypes from "prop-types";
import { exitPreview } from "../useMaintenance";

// Shown while the site is under maintenance but this browser may see it
// (preview link, or signed in as an admin / the event manager), so nobody
// mistakes the preview for the live site.
export default function PreviewBar({ confid, via }) {
  return (
    <>
      {/* Keeps the footer clear of the bar. */}
      <div className="h-14 sm:h-12" aria-hidden="true" />
      <div
        role="status"
        className="fixed inset-x-0 bottom-0 z-[100] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2.5 text-[13px] sm:text-sm text-white shadow-[0_-4px_16px_rgba(0,0,0,0.2)]"
        style={{ background: "linear-gradient(90deg, #b45309, #d97706)" }}
      >
        <span className="font-semibold uppercase tracking-wide">Preview</span>
        <span className="text-white/90">
          Visitors see the maintenance page. You are seeing the website
          {via === "login" ? " after signing in to XCEED." : " through a preview link."}
        </span>
        <button
          type="button"
          onClick={() => exitPreview(confid)}
          className="rounded-md border border-white/60 px-3 py-0.5 font-semibold hover:bg-white/15"
        >
          Exit preview
        </button>
      </div>
    </>
  );
}

PreviewBar.propTypes = {
  confid: PropTypes.string.isRequired,
  via: PropTypes.string,
};
