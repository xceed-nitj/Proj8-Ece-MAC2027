import { useState, useEffect } from "react";
import getEnvironment from "../getenvironment";
import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

// Shared page chrome (Navbar + blue hero header + Footer) used by every page
// that wants the "common template" look. Edit this once and every page that
// renders <PageShell> picks up the change — CommonTemplate itself included.
// Deterministic low-poly background for the page banner (blue / rose facets).
const POLY_COLORS = ["#0b3c8c", "#082a63", "#1554c0", "#123f8f", "#3a1d6e", "#7a1450", "#c2185b", "#0e4aa8"];
function LowPolyBackground() {
  const cols = 9;
  const rows = 3;
  const w = 1440 / cols;
  const h = 300 / rows;
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const pts = [];
  for (let r = 0; r <= rows; r++) {
    pts.push([]);
    for (let c = 0; c <= cols; c++) {
      const edgeX = c === 0 || c === cols;
      const edgeY = r === 0 || r === rows;
      pts[r].push([
        c * w + (edgeX ? 0 : (rand() - 0.5) * w * 0.7),
        r * h + (edgeY ? 0 : (rand() - 0.5) * h * 0.7),
      ]);
    }
  }
  const tris = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = pts[r][c], b = pts[r][c + 1], d = pts[r + 1][c], e = pts[r + 1][c + 1];
      const flip = (r + c) % 2 === 0;
      tris.push(flip ? [a, b, e] : [a, b, d], flip ? [a, e, d] : [b, e, d]);
    }
  }
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
      {tris.map((t, i) => (
        <polygon
          key={i}
          points={t.map((p) => p.join(",")).join(" ")}
          fill={POLY_COLORS[Math.floor(rand() * POLY_COLORS.length)]}
          stroke="rgba(255,255,255,0.04)"
        />
      ))}
    </svg>
  );
}

// Shared page chrome (Navbar + low-poly title banner + Footer) used by every
// page that wants the "common template" look. Edit this once and every page
// that renders <PageShell> picks up the change — CommonTemplate itself included.
export function PageShell({ confid, title, loading, maxWidth = "max-w-[1300px]", children }) {
  return (
    <div className="min-h-screen bg-white mac-font-body">
      <Navbar confid={confid} />

      {/* ── Title banner ── */}
      <div className="relative w-full overflow-hidden" style={{ minHeight: "180px" }}>
        <LowPolyBackground />
        <div className="absolute inset-0" style={{ background: "rgba(8,42,99,0.25)" }} />
        <div className="relative z-10 flex min-h-[180px] sm:min-h-[184px] items-center justify-center px-4 py-10 text-center">
          <motion.h1
            className="mac-font-heading font-bold uppercase text-white leading-tight"
            style={{ fontSize: "clamp(2rem, 4.6vw, 3.6rem)", textShadow: "0 2px 10px rgba(0,0,0,0.25)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {loading ? <span className="inline-block w-72 h-12 bg-white/15 rounded animate-pulse align-middle" /> : title}
          </motion.h1>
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
          {data.description && <div dangerouslySetInnerHTML={{ __html: data.description }} />}
          {/* Sub-sections (subheading + content) added in the admin panel */}
          {(data.sections || []).map((sec, i) => (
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
