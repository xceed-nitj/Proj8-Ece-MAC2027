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
              <img
                src="/ece2.jpg"
                alt="Department of Electronics and Communication Engineering, NIT Jalandhar"
                className="w-full max-h-[450px] object-cover mb-7 shadow-sm"
              />
              <Html html={about[0]?.description} loading={loading} />
            </section>
          )}

          {visible.aboutInstitute && (
            <section>
              <Banner id="about-nitj">{about[1]?.title || "About NIT Jalandhar"}:</Banner>
              <Html html={about[1]?.description} loading={loading} />
            </section>
          )}

          {visible.aboutDept && (
            <section>
              <Banner id="about-dept">{about[2]?.title || "About the Department"}:</Banner>
              <Html html={about[2]?.description} loading={loading} />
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

      <QuickLinksStrip />
      <Footer />
    </div>
  );
}

export default Home;
