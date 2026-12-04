import useConfData from "../../useConfData";

function fmt(d) {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// Sidebar "Time Line" table from the conference's event dates.
export default function TimelineTable({ confid }) {
  const { data, loading } = useConfData(`eventDates/conference/${confid}`);
  const dates = Array.isArray(data)
    ? [...data].sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))
    : [];

  return (
    <table className="w-full text-left border border-slate-400 text-[15px] text-slate-600 bg-[#eceff4]">
      <thead>
        <tr className="bg-[#e3e7ee] text-slate-700">
          <th className="text-left font-semibold px-2 py-2.5">Event</th>
          <th className="text-left font-semibold px-2 py-2.5 w-[110px]">Date</th>
        </tr>
      </thead>
      <tbody>
        {loading &&
          [0, 1, 2, 3].map((i) => (
            <tr key={i}>
              <td className="px-2 py-2.5"><div className="h-3 w-40 rounded bg-slate-300 animate-pulse" /></td>
              <td className="px-2 py-2.5"><div className="h-3 w-20 rounded bg-slate-300 animate-pulse" /></td>
            </tr>
          ))}
        {!loading && dates.length === 0 && (
          <tr>
            <td colSpan={2} className="px-2 py-4 text-center italic">Dates will be announced soon.</td>
          </tr>
        )}
        {dates.map((d) => (
          <tr key={d._id} className={d.completed ? "opacity-70" : ""}>
            <td className="px-2 py-2.5 align-top">{d.title}</td>
            <td className="px-2 py-2.5 align-top whitespace-nowrap">
              {d.extended && d.newDate ? (
                <>
                  <span className="block line-through text-slate-400">{fmt(d.date)}</span>
                  <span className="block font-bold" style={{ color: "var(--mac-accent)" }}>{fmt(d.newDate)}</span>
                </>
              ) : (
                fmt(d.date)
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
