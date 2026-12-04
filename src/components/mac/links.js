import useComponentDesign from "../../useComponentDesign";

// Existing pages on the site (common templates in the AMS backend). Kept in
// one place so the hero, quick-link strip, sidebar and footer always point
// at the same pages as the menu.
export const PAGES = {
  tracks: "/69cc7e9d993a5edc16baf1c0",
  registrationFee: "/69cc7ebb993a5edc16baf397",
  registrationLink: "/69cc7eb5993a5edc16baf30e",
  accommodation: "/69cc7ec7993a5edc16baf3f2",
  location: "/69cc7ec2993a5edc16baf3cc",
  contact: "/69cc7eaf993a5edc16baf2ca",
  organisingHeads: "/69cc7e87993a5edc16baf0d8",
  deptWebsite: "https://departments.nitj.ac.in/dept/ece/home/",
};

// The speakers page is whichever design (/speakers1../speakers5) is selected
// in the admin panel's Speaker Layout tab, same as the menu's Speakers link.
export function useSpeakersHref(confid) {
  const design = useComponentDesign(confid, "speakers");
  return `/speakers${design || 1}`;
}
