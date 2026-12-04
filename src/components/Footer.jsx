import { Link } from "react-router-dom";
import FlagCounter from "./FlagCounter";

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

const QUICK_LINKS = [
  { name: "Call for Papers / Tracks", href: "/69cc7e9d993a5edc16baf1c0" },
  { name: "Keynote Speakers", href: "/69cc7ea8993a5edc16baf25a" },
  { name: "Registration Fee", href: "/69cc7ebb993a5edc16baf397" },
  { name: "Accommodation", href: "/69cc7ec7993a5edc16baf3f2" },
  { name: "Location", href: "/69cc7ec2993a5edc16baf3cc" },
];

export default function Footer() {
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
            <FooterHeading>Organised By:</FooterHeading>
            <p className="leading-relaxed mb-7">
              Department of Electronics and Communication Engineering,
              <br />
              Dr B R Ambedkar NIT Jalandhar
            </p>
            <FooterHeading>Quick Links:</FooterHeading>
            <ul className="space-y-1.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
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
                src="https://www.google.com/maps?q=Dr+B+R+Ambedkar+National+Institute+of+Technology+Jalandhar&output=embed"
                className="w-full h-[230px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-5">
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
