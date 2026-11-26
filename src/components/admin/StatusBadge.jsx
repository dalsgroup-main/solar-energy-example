const TONES = {
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  yellow: "bg-amber-50 text-amber-800 border-amber-200",
  red: "bg-red-50 text-red-700 border-red-200",
  blue: "bg-sky-50 text-sky-800 border-sky-200",
  purple: "bg-violet-50 text-violet-800 border-violet-200",
  gray: "bg-secondary text-foreground/70 border-border",
};

const MAP = {
  New: "blue",
  "Assessment required": "yellow",
  "Assessment completed": "yellow",
  "Quotation prepared": "purple",
  "Awaiting approval": "yellow",
  Won: "green",
  Lost: "red",
  Draft: "gray",
  "Under review": "yellow",
  Prepared: "blue",
  Sent: "blue",
  Accepted: "green",
  Rejected: "red",
  Expired: "red",
  Scheduled: "blue",
  "In progress": "yellow",
  Completed: "green",
  Cancelled: "red",
  Open: "blue",
  "Technician assigned": "purple",
  Resolved: "green",
  Closed: "gray",
  "Awaiting customer": "yellow",
  published: "green",
  draft: "gray",
  active: "green",
  archived: "gray",
  Available: "green",
  "On site": "yellow",
  Unavailable: "gray",
  Urgent: "red",
  High: "yellow",
  Normal: "blue",
  Low: "gray",
};

export default function StatusBadge({ value }) {
  const tone = TONES[MAP[value] || "gray"];
  return (
    <span className={`inline-flex whitespace-nowrap rounded-sm border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${tone}`}>
      {value || "—"}
    </span>
  );
}