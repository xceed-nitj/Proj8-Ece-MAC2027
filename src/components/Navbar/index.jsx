import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon, HomeIcon } from "@heroicons/react/24/solid";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import getEnvironment from "../../getenvironment";
import { CONF_ID } from "../../config";
import TopHeader from "./TopHeader";

// ─── Fallback menu ────────────────────────────────────────────────────────────
// Same shape as the backend (GET /conferencemodule/navitem/public/:confId) and
// the same entries as server/scripts/seedMac2027Navbar.js in the AMS repo, so
// the site looks identical whether the menu comes from the backend or not.
// "Home" is not part of the data: it is always pinned first, as an icon link.
const FALLBACK_ITEMS = [
  {
    label: "About Us",
    linkType: "custom",
    url: "",
    subItems: [
      { label: "About the Conference", linkType: "custom", url: "/#about-conference" },
      { label: "About NIT Jalandhar", linkType: "custom", url: "/#about-nitj" },
      { label: "About Dept. of ECE", linkType: "custom", url: "/#about-dept" },
    ],
  },
  {
    label: "Committee",
    linkType: "custom",
    url: "",
    subItems: [
      { label: "Organising Heads", linkType: "template", templateId: "69cc7e87993a5edc16baf0d8" },
      { label: "Advisory Committee", linkType: "template", templateId: "69cc7e90993a5edc16baf125" },
      { label: "Technical Committee", linkType: "template", templateId: "69cc7e95993a5edc16baf14b" },
      { label: "Other Committees", linkType: "template", templateId: "69cc7e99993a5edc16baf181" },
    ],
  },
  {
    label: "Authors",
    linkType: "custom",
    url: "",
    subItems: [
      { label: "Call for Papers / Tracks", linkType: "template", templateId: "69cc7e9d993a5edc16baf1c0" },
      { label: "Important Dates", linkType: "custom", url: "/#important-dates" },
    ],
  },
  { label: "Speakers", linkType: "template", templateId: "69cc7ea8993a5edc16baf25a" },
  {
    label: "Registration",
    linkType: "custom",
    url: "",
    subItems: [
      { label: "Registration Fee", linkType: "template", templateId: "69cc7ebb993a5edc16baf397" },
      { label: "Registration Link", linkType: "template", templateId: "69cc7eb5993a5edc16baf30e" },
    ],
  },
  { label: "Accommodation", linkType: "template", templateId: "69cc7ec7993a5edc16baf3f2" },
  { label: "Location", linkType: "template", templateId: "69cc7ec2993a5edc16baf3cc" },
  { label: "Contact Us", linkType: "template", templateId: "69cc7eaf993a5edc16baf2ca" },
];

// ─── Backend item mapping ─────────────────────────────────────────────────────

function resolveHref(item) {
  if (item.linkType === "template") return `/${item.templateId || ""}`;
  return item.url || "";
}

function mapNavItem(item) {
  const subs = (item.subItems || []).filter((s) => s.isActive !== false);
  return {
    name: item.label,
    href: resolveHref(item),
    isExternal: item.linkType === "external",
    subItems: subs.length
      ? [...subs]
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((s) => ({
            name: s.label,
            href: resolveHref(s),
            isExternal: s.linkType === "external",
          }))
      : undefined,
  };
}

const FALLBACK_NAV = FALLBACK_ITEMS.map(mapNavItem);

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function isActive(href, location) {
  if (!href) return false;
  const [path, hash] = href.split("#");
  if (hash) return location.pathname === (path || "/") && location.hash === `#${hash}`;
  return location.pathname === href;
}

// Internal links go through the router; "/#section" links scroll on the home page.
function NavLink({ item, className, onClick, children }) {
  if (item.isExternal) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={item.href || "/"} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

const Chevron = ({ className }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

// ─── Desktop item ─────────────────────────────────────────────────────────────

function DesktopNavItem({ item, location }) {
  const active = item.subItems
    ? item.subItems.some((s) => isActive(s.href, location))
    : isActive(item.href, location);

  const linkClass = cx(
    "mac-nav-link flex items-center gap-1 h-[50px] px-2.5 xl:px-3 2xl:px-4 transition-colors duration-150 hover:bg-white/10",
    active && "mac-nav-active"
  );

  if (!item.subItems) {
    return (
      <li className="mac-nav-item relative">
        <NavLink item={item} className={linkClass}>
          {item.name}
        </NavLink>
      </li>
    );
  }

  return (
    <li className="mac-nav-item relative group">
      <button type="button" className={linkClass} aria-haspopup="true">
        {item.name}
        <Chevron className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:rotate-180" />
      </button>
      <div className="absolute left-0 top-full z-50 min-w-[240px] opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150">
        <ul
          className="bg-white py-1 shadow-xl"
          style={{ borderTop: "3px solid var(--mac-accent)" }}
        >
          {item.subItems.map((sub) => (
            <li key={sub.name}>
              <NavLink
                item={sub}
                className={cx(
                  "block px-4 py-2.5 text-[13px] font-semibold border-l-4 transition-colors duration-150",
                  isActive(sub.href, location)
                    ? "border-[color:var(--mac-accent)] bg-[#f3f6ff] text-[color:var(--mac-accent)]"
                    : "border-transparent text-slate-700 hover:border-[color:var(--mac-primary-2)] hover:bg-[#f3f6ff] hover:text-[color:var(--mac-primary)]"
                )}
              >
                {sub.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar({ confid = CONF_ID }) {
  const location = useLocation();
  const [loadingNav, setLoadingNav] = useState(true);
  const [navItems, setNavItems] = useState(FALLBACK_NAV);
  const [mobileOpen, setMobileOpen] = useState({});

  // Menu comes from the AMS admin panel (Nav Menu tab). The hardcoded menu is
  // used while the conference is in "static" navbar mode, when nothing has
  // been configured yet, or if the request fails.
  useEffect(() => {
    let cancelled = false;
    getEnvironment()
      .then((apiUrl) =>
        axios.get(`${apiUrl}/conferencemodule/navitem/public/${confid}`, { withCredentials: true })
      )
      .then((res) => {
        if (cancelled) return;
        const { navbarMode, items = [] } = res.data || {};
        const regular = items.filter((i) => !i.isButton);
        if (navbarMode === "dynamic" && regular.length > 0) {
          // left items first, then right, each already ordered by the server
          const ordered = [
            ...regular.filter((i) => i.section !== "right"),
            ...regular.filter((i) => i.section === "right"),
          ];
          setNavItems(ordered.map(mapNavItem));
        }
      })
      .catch((err) => console.error("Navbar fetch failed, using fallback menu:", err))
      .finally(() => {
        if (!cancelled) setLoadingNav(false);
      });
    return () => {
      cancelled = true;
    };
  }, [confid]);

  const homeActive = location.pathname === "/" && !location.hash;

  return (
    <>
      <TopHeader />
      <div className="sticky top-0 z-50">
        <Disclosure as="nav" className="mac-navbar shadow-md" aria-label="Main navigation">
          {({ open, close }) => (
            <>
              {/* Desktop */}
              <div className="hidden lg:block">
                {/* Wraps onto a second row rather than overflowing if the admin adds many items. */}
                <ul className="max-w-[1440px] mx-auto flex flex-wrap items-stretch justify-center px-2">
                  <li className="mac-nav-item relative">
                    <Link
                      to="/"
                      className={cx(
                        "mac-nav-link flex items-center gap-1.5 h-[50px] px-3 xl:px-4 hover:bg-white/10",
                        homeActive && "mac-nav-active"
                      )}
                    >
                      <HomeIcon className="h-4 w-4" />
                      Home
                    </Link>
                  </li>
                  {loadingNav
                    ? [70, 90, 80, 76, 96, 110, 74, 84].map((w, i) => (
                        <li key={i} className="mac-nav-item relative flex items-center px-4">
                          <span className="h-3 rounded-full bg-white/25 animate-pulse" style={{ width: w }} />
                        </li>
                      ))
                    : navItems.map((item) => (
                        <DesktopNavItem key={item.name} item={item} location={location} />
                      ))}
                </ul>
              </div>

              {/* Mobile bar */}
              <div className="lg:hidden flex items-center justify-between h-[50px] px-4">
                <Link to="/" className="mac-font-heading text-white text-lg tracking-wider" onClick={() => close()}>
                  MAC-2027
                </Link>
                <Disclosure.Button
                  className="p-2 rounded text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Toggle menu"
                >
                  {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                </Disclosure.Button>
              </div>

              {/* Mobile panel */}
              <Disclosure.Panel
                className="lg:hidden absolute left-0 right-0 top-full max-h-[75vh] overflow-y-auto shadow-2xl"
                style={{ background: "var(--mac-primary-dark)", borderBottom: "3px solid var(--mac-accent)" }}
              >
                <ul className="py-2">
                  <li>
                    <Link
                      to="/"
                      onClick={() => close()}
                      className={cx(
                        "mac-nav-link flex items-center gap-2 px-5 py-3 border-b border-white/10",
                        homeActive && "mac-nav-active"
                      )}
                    >
                      <HomeIcon className="h-4 w-4" /> Home
                    </Link>
                  </li>
                  {navItems.map((item) => {
                    if (!item.subItems) {
                      return (
                        <li key={item.name}>
                          <NavLink
                            item={item}
                            onClick={() => close()}
                            className={cx(
                              "mac-nav-link block px-5 py-3 border-b border-white/10",
                              isActive(item.href, location) && "mac-nav-active"
                            )}
                          >
                            {item.name}
                          </NavLink>
                        </li>
                      );
                    }
                    const expanded = !!mobileOpen[item.name];
                    return (
                      <li key={item.name} className="border-b border-white/10">
                        <button
                          type="button"
                          onClick={() => setMobileOpen((p) => ({ ...p, [item.name]: !p[item.name] }))}
                          className="mac-nav-link w-full flex items-center justify-between px-5 py-3"
                          aria-expanded={expanded}
                        >
                          {item.name}
                          <Chevron className={cx("h-4 w-4 transition-transform", expanded && "rotate-180")} />
                        </button>
                        {expanded && (
                          <ul className="bg-white">
                            {item.subItems.map((sub) => (
                              <li key={sub.name}>
                                <NavLink
                                  item={sub}
                                  onClick={() => close()}
                                  className={cx(
                                    "block pl-8 pr-5 py-2.5 text-sm font-semibold border-l-4",
                                    isActive(sub.href, location)
                                      ? "border-[color:var(--mac-accent)] text-[color:var(--mac-accent)]"
                                      : "border-transparent text-slate-700"
                                  )}
                                >
                                  {sub.name}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </>
  );
}
