const LOGOS = [
  { src: "/nitj.png", alt: "Dr B R Ambedkar NIT Jalandhar" },
  { src: "/ieee.png", alt: "IEEE Delhi Section" },
  { src: "/IEEE_student_branch.png", alt: "IEEE NITJ Student Branch" },
];

// White band of organiser / partner logos under the hero.
export default function PartnerStrip() {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-around gap-4 sm:gap-10">
        {LOGOS.map((l) => (
          <img key={l.src} src={l.src} alt={l.alt} className="h-9 sm:h-[72px] w-auto max-w-[30%] object-contain" />
        ))}
      </div>
    </div>
  );
}
