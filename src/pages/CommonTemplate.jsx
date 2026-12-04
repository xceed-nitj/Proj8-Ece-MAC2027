import { useState, useEffect, useMemo } from "react";
import getEnvironment from "../getenvironment";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

// Shared page chrome (Navbar + title banner + Footer) used by every
// page that wants the "common template" look. Edit this once and every page
// that renders <PageShell> picks up the change — CommonTemplate itself included.
// Tidies page HTML written in the admin panel's editor before display:
// - drops headings with no text (e.g. <h2><br></h2>), which otherwise show as
//   empty banner strips
// - turns a short paragraph that is only bold text ("Conference Theme",
//   "Track 1: ...") into a styled subheading
// - collapses runs of blank paragraphs into a single spacer and removes
//   blank paragraphs next to headings
// - drops pasted near-black / invisible white inline text colours
function tidyHtml(html) {
  if (!html || typeof DOMParser === "undefined") return html || "";
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild;
  const isBlank = (el) => !el.textContent.replace(/\u00a0/g, " ").trim() && !el.querySelector("img, iframe, table, video");

  // Inline text colours pasted from Word/web: near-black follows the page's
  // body colour; white text with no background of its own (invisible on the
  // white page) is reset too.
  const rgb = (v) => {
    const m = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(v || "");
    if (m) return [+m[1], +m[2], +m[3]];
    if (/^(black|windowtext)$/i.test(v)) return [0, 0, 0];
    if (/^white$/i.test(v)) return [255, 255, 255];
    const h = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v || "");
    if (!h) return null;
    const x = h[1].length === 3 ? h[1].split("").map((c) => c + c).join("") : h[1];
    return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
  };
  const hasBackground = (el) => {
    for (let n = el; n && n !== root; n = n.parentElement) {
      const bg = n.style?.backgroundColor;
      if (bg && bg !== "transparent" && !/rgba\([^)]*,\s*0\)/.test(bg)) return true;
    }
    return false;
  };
  root.querySelectorAll("[style]").forEach((el) => {
    const c = rgb(el.style.color);
    if (!c) return;
    const lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
    if (lum < 0.18 || (lum > 0.92 && !hasBackground(el))) el.style.removeProperty("color");
  });

  root.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((h) => {
    if (isBlank(h)) h.remove();
  });

  root.querySelectorAll("p").forEach((p) => {
    const text = p.textContent.replace(/\u00a0/g, " ").trim();
    const bold = p.querySelectorAll("strong, b");
    if (!text || text.length > 120 || bold.length === 0 || p.closest("td, th, li")) return;
    const boldText = Array.from(bold).map((b) => b.textContent).join("").replace(/\u00a0/g, " ").trim();
    if (boldText === text && !p.querySelector("a")) p.classList.add("mac-minor-heading");
  });

  // Blank paragraphs: drop repeats, and any next to a heading (headings
  // already carry their own spacing).
  const isHeading = (el) => el && (/^H[1-6]$/.test(el.tagName) || el.classList.contains("mac-minor-heading"));
  let prevBlank = false;
  Array.from(root.children).forEach((el) => {
    const blank = el.tagName === "P" && isBlank(el);
    if (blank && (prevBlank || el === root.firstElementChild || isHeading(el.previousElementSibling) || isHeading(el.nextElementSibling))) {
      el.remove();
      return;
    }
    prevBlank = blank;
  });
  while (root.lastElementChild && root.lastElementChild.tagName === "P" && isBlank(root.lastElementChild)) {
    root.lastElementChild.remove();
  }
  return root.innerHTML;
}

export function PageShell({ confid, title, loading, maxWidth = "max-w-[1300px]", children }) {
  return (
    <div className="min-h-screen bg-white mac-font-body">
      <Navbar confid={confid} />

      {/* ── Title banner ── */}
      <div className="mac-signal-bg mac-page-banner w-full">
        <div className="relative z-10 flex min-h-[200px] sm:min-h-[230px] flex-col items-center justify-center px-4 py-10 text-center">
          <motion.h1
            className="mac-font-heading font-bold uppercase text-white leading-tight"
            style={{ fontSize: "clamp(2rem, 4.6vw, 3.6rem)", textShadow: "0 2px 10px rgba(0,0,0,0.25)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {loading ? <span className="inline-block w-72 h-12 bg-white/15 rounded animate-pulse align-middle" /> : title}
          </motion.h1>
          <span className="mac-banner-rule mt-3" aria-hidden="true" />
          <nav className="mt-3 text-[13px] sm:text-sm text-white/80" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white hover:underline">Home</Link>
            <span className="mx-2 text-white/50">›</span>
            <span className="text-[color:var(--mac-accent-light)] font-semibold">{loading ? "…" : title}</span>
          </nav>
        </div>
      </div>

      {/* ── Content ── */}
      <main className="min-h-[40vh] bg-white">
        <div className={`${maxWidth} mx-auto px-4 sm:px-8 lg:px-[72px] py-10 sm:py-14`}>{children}</div>
      </main>

      <Footer />
    </div>
  );
}

const CommonTemplate = ({ confid }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { templateid } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [templateid]);

  useEffect(() => {
    setIsLoading(true);
    (async () => {
      try {
        const apiUrl = await getEnvironment();
        const res = await fetch(
          `${apiUrl}/conferencemodule/commontemplate/${confid}/${templateid}`,
          { method: "GET", credentials: "include", headers: { "Content-Type": "application/json" } }
        );
        if (!res.ok) throw new Error("Network response was not ok");
        setData(await res.json());
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [confid, templateid]);

  const pageTitle = data?.pageTitle || "";
  const descriptionHtml = useMemo(() => tidyHtml(data?.description), [data]);
  const sections = useMemo(
    () => (data?.sections || []).map((sec) => ({ ...sec, content: tidyHtml(sec.content) })),
    [data]
  );

  return (
    <PageShell
      confid={confid}
      loading={isLoading}
      title={<span dangerouslySetInnerHTML={{ __html: pageTitle }} />}
    >
      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-4 bg-blue-50 rounded"
              style={{ width: `${65 + Math.random() * 35}%` }}
            />
          ))}
        </div>
      ) : data ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mac-content"
        >
          {descriptionHtml && <div dangerouslySetInnerHTML={{ __html: descriptionHtml }} />}
          {/* Sub-sections (subheading + content) added in the admin panel */}
          {sections.map((sec, i) => (
            <section key={sec._id || i} className="mac-subsection">
              {sec.heading && <h3 className="mac-subheading">{sec.heading}</h3>}
              {sec.content && <div dangerouslySetInnerHTML={{ __html: sec.content }} />}
            </section>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-slate-400 text-sm">Content not available.</p>
        </div>
      )}
    </PageShell>
  );
};

export default CommonTemplate;
