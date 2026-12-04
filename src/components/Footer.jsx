import { Link } from "react-router-dom";
import FlagCounter from "./FlagCounter";
import useConfData from "../useConfData";
import { CONF_ID } from "../config";
import { PAGES, useSpeakersHref } from "./mac/links";

// NIT Jalandhar map embed already used by the site's Location page.
const NITJ_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.1377287966196!2d75.53326491497945!3d31.39686998141244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a5747a9eb91%3A0xee7a6c0cae52768!2sDr%20B%20R%20Ambedkar%20National%20Institute%20of%20Technology%20Jalandhar!5e0!3m2!1sen!2sin!4v1679911376371!5m2!1sen!2sin";

// Prefer the coordinates saved in the admin panel's Location tab.
function mapSrc(location) {
  const lat = parseFloat(location?.latitude);
  const lng = parseFloat(location?.longitude);
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  }
  return NITJ_MAP_EMBED;
}

const Icon = ({ d }) => (
  <svg className="h-4 w-4 mt-[3px] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={d} />
  </svg>
);

const ICONS = {
  pin: "M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  phone:
    "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  globe:
    "M21 12a9 9 0 11-18 0 9 9 0 0118 0zM3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18",
};

function FooterHeading({ children }) {
  return (
    <div className="mb-5">
      <h3 className="mac-font-heading text-[24px] font-semibold uppercase" style={{ color: "var(--mac-accent-light)" }}>
        {children}
      </h3>
      <div className="mac-rule mt-2" />
    </div>
  );
}

export default function Footer({ confid = CONF_ID }) {
  const { data: location } = useConfData(`location/${confid}`);
  const speakersHref = useSpeakersHref(confid);
  const quickLinks = [
    { name: "Call for Papers / Tracks", href: PAGES.tracks },
    { name: "Keynote Speakers", href: speakersHref },
    { name: "Registration Fee", href: PAGES.registrationFee },
    { name: "Accommodation", href: PAGES.accommodation },
    { name: "Location", href: PAGES.location },
    { name: "Contact Us", href: PAGES.contact },
  ];

  return (
    <footer className="mac-footer mac-signal-bg text-white/90 text-[15px]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-16 pt-12 pb-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.3fr]">
          {/* Contact */}
          <div>
            <FooterHeading>Contact Us:</FooterHeading>
            <ul className="space-y-2.5 leading-relaxed">
              <li className="flex gap-3">
                <Icon d={ICONS.pin} />
                <span>
                  Dept. of Electronics and Communication Engineering
                  <br />
                  Dr B R Ambedkar National Institute of Technology,
                  <br />
                  Jalandhar, Punjab, India-144011
                </span>
              </li>
              <li className="flex gap-3">
                <Icon d={ICONS.mail} />
                <a href="mailto:mac2027@nitj.ac.in" className="hover:underline">mac2027@nitj.ac.in</a>
              </li>
              <li className="flex gap-3">
                <Icon d={ICONS.phone} />
                <a href="tel:+911815037855" className="hover:underline">Dr. Kundan Kumar: 0181-5037855</a>
              </li>
              <li className="flex gap-3">
                <Icon d={ICONS.globe} />
                <a href="https://www.nitj.ac.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  https://www.nitj.ac.in
                </a>
              </li>
            </ul>
          </div>

          {/* Organised by + quick links */}
          <div>
            <FooterHeading>About MAC 2027:</FooterHeading>
            <p className="leading-relaxed mb-3 text-justify hyphens-auto">
              The International Conference MAC 2027 brings together leading researchers and
              industry experts to explore advances in recent technologies.
            </p>
            <p className="leading-relaxed mb-7 text-white/75">
              Organized by Dept. of Electronics &amp; Communication Engineering, NIT Jalandhar
            </p>
            <FooterHeading>Quick Links:</FooterHeading>
            <ul className="space-y-1.5">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="hover:underline hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Venue */}
          <div>
            <FooterHeading>Venue:</FooterHeading>
            <div className="overflow-hidden rounded border border-white/20 bg-white/5">
              <iframe
                title="NIT Jalandhar on Google Maps"
                src={mapSrc(location)}
                className="w-full h-[230px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <Link
              to={PAGES.location}
              className="mt-2 inline-block text-sm font-semibold hover:underline"
              style={{ color: "var(--mac-accent-light)" }}
            >
              How to Reach NIT Jalandhar →
            </Link>
            <div className="mt-4">
              <FlagCounter />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/20 text-center text-sm text-white/80">
          © 2027 MAC-2027 · NIT Jalandhar · Developed &amp; maintained by{" "}
          <a
            href="https://xceed.nitj.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:underline"
            style={{ color: "var(--mac-accent-light)" }}
          >
            XCEED NITJ
          </a>
        </div>
      </div>
    </footer>
  );
}
