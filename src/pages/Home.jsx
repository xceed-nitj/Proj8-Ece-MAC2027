import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/mac/Hero";
import PartnerStrip from "../components/mac/PartnerStrip";
import Ticker from "../components/mac/Ticker";
import SpeakerCarousel from "../components/mac/SpeakerCarousel";
import TimelineTable from "../components/mac/TimelineTable";
import InfoBox from "../components/mac/InfoBox";
import QuickLinksStrip from "../components/mac/QuickLinksStrip";
import getEnvironment from "../getenvironment";
import useConfData from "../useConfData";
import { PAGES } from "../components/mac/links";

// Section photos the old About components used.
const CONF_IMAGES = ["/ece3.png", "/ece2.png", "/ece4.jpg"];
const NITJ_IMAGES = ["/img1.jpg", "/img2.jpg", "/img3.jpg", "/ece2.jpg"];
const DEPT_IMAGES = ["/ece1.jpeg", "/ece3.png", "/ece4.jpg"];

// Cross-fading photo, like the welcome image on the reference site.
function PhotoFade({ images, alt, className = "" }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % images.length), 4500);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <div className={`relative overflow-hidden shadow-sm bg-slate-100 ${className}`}>
      {images.map((src, n) => (
        <img
          key={src}
          src={src}
          alt={n === i ? alt : ""}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: n === i ? 1 : 0 }}
          loading="lazy"
        />
      ))}
    </div>
  );
}

// Which blocks are shown is still controlled from the admin panel's Home
// Layout tab (visibility only; the page layout itself is fixed).
const DEFAULT_VISIBLE = {
  slider: true,
  aboutConf: true,
  timeline: true,
  aboutInstitute: true,
  aboutDept: true,
  cmtNotice: true,
};

function useSectionVisibility(confId) {
  const [visible, setVisible] = useState(DEFAULT_VISIBLE);
  useEffect(() => {
    let cancelled = false;
    getEnvironment()
      .then((apiUrl) =>
        axios.get(`${apiUrl}/conferencemodule/homelayout/public/${confId}`, { withCredentials: true })
      )
      .then((res) => {
        if (cancelled || !Array.isArray(res.data?.sections) || !res.data.sections.length) return;
        const v = { ...DEFAULT_VISIBLE };
        res.data.sections.forEach((s) => {
          if (s.key in v) v[s.key] = s.visible !== false;
        });
        setVisible(v);
      })
      .catch((err) => console.error("Home layout fetch failed, showing all sections:", err));
    return () => {
      cancelled = true;
    };
  }, [confId]);
  return visible;
}

function Html({ html, loading }) {
  if (loading) {
    return (
      <div className="space-y-3 animate-pulse" aria-hidden="true">
        {[100, 96, 98, 90, 70].map((w, i) => (
          <div key={i} className="h-4 rounded bg-slate-200" style={{ width: `${w}%` }} />
        ))}
      </div>
    );
  }
  return (
    <div
      className="text-left md:text-justify leading-[1.75] text-[16px] [&_p]:mb-4"
      style={{ color: "var(--mac-text)" }}
      dangerouslySetInnerHTML={{ __html: html || "" }}
    />
  );
}

function Banner({ id, children }) {
  return (
    <h3 id={id} className="mac-banner scroll-mt-24 text-[26px] px-6 py-2.5 mt-10 mb-5">
      {children}
    </h3>
  );
}

function Home({ confId }) {
  const location = useLocation();
  const visible = useSectionVisibility(confId);
  const { data: home, loading } = useConfData(`home/conf/${confId}`);
  const about = home?.about || [];

  // Scroll to "/#section" targets coming from the menu; otherwise to top.
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const t = setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => clearTimeout(t);
  }, [location.hash, loading]);

  return (
    <div className="bg-white mac-font-body overflow-x-hidden">
      <Navbar confid={confId} />

      {visible.slider && <Hero />}
      <PartnerStrip />
      <Ticker confid={confId} />

      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-[4%] xl:px-0 py-8 lg:py-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,812px)_408px] xl:justify-between">
        {/* ── Main column ── */}
        <main className="min-w-0">
          {visible.aboutConf && (
            <section id="about-conference" className="scroll-mt-24">
              <div className="text-center">
                <h2 className="mac-font-heading font-semibold text-[34px] sm:text-[44px]" style={{ color: "var(--mac-accent)" }}>
                  Welcome to MAC-2027
                </h2>
                <div className="mac-rule mt-2 mb-6" />
              </div>
              <PhotoFade images={CONF_IMAGES} alt="MAC 2027 at NIT Jalandhar" className="w-full h-[240px] sm:h-[450px] mb-7" />
              <Html html={about[0]?.description} loading={loading} />
            </section>
          )}

          {visible.aboutInstitute && (
            <section>
              <Banner id="about-nitj">{about[1]?.title || "About NIT Jalandhar"}:</Banner>
              <PhotoFade images={NITJ_IMAGES} alt="NIT Jalandhar campus" className="w-full h-[220px] sm:h-[340px] mb-5" />
              <Html html={about[1]?.description} loading={loading} />
            </section>
          )}

          {visible.aboutDept && (
            <section>
              <Banner id="about-dept">{about[2]?.title || "About the Department"}:</Banner>
              <PhotoFade images={DEPT_IMAGES} alt="Department of Electronics and Communication Engineering" className="w-full h-[220px] sm:h-[340px] mb-5" />
              <Html html={about[2]?.description} loading={loading} />
              <a
                href={PAGES.deptWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold hover:underline"
                style={{ color: "var(--mac-accent)" }}
              >
                Visit Website →
              </a>
            </section>
          )}

          {visible.cmtNotice && (
            <p className="mt-8 text-[13px] leading-relaxed text-slate-500 text-justify">
              The Microsoft CMT service was used for managing the peer-reviewing process for this
              conference. This service was provided for free by Microsoft and they bore all expenses,
              including costs for Azure cloud services as well as for software development and support.
            </p>
          )}
        </main>

        {/* ── Sidebar ── */}
        <aside className="self-start rounded-lg border border-slate-300 bg-[#eceff4] px-5 py-8 space-y-10">
          <section className="text-center">
            <h2 className="mac-heading text-[30px] mb-6">Keynote Speakers</h2>
            <SpeakerCarousel confid={confId} />
          </section>

          {visible.timeline && (
            <section id="important-dates" className="text-center scroll-mt-24">
              <h2 className="mac-heading text-[30px] mb-4">Time Line</h2>
              <TimelineTable confid={confId} />
            </section>
          )}

          <div className="space-y-7">
            <InfoBox title="About NIT Jalandhar" href="/#about-nitj" />
            <InfoBox title="About Dept. of Electronics & Communication Engg." href="/#about-dept" />
          </div>
        </aside>
      </div>

      <QuickLinksStrip confid={confId} />
      <Footer confid={confId} />
    </div>
  );
}

export default Home;
