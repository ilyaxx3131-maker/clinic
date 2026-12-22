export default function Icon({ name = "arrow", ...props }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {name === "arrow" && <path d="M19 12H5m7-7-7 7 7 7" />}
    {name === "calendar" && <><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M8 3v6m8-6v6M4 10h16M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1" /></>}
    {name === "diagonal" && <path d="M18 6H6v12M6 6l12 12" />}
    {name === "tooth" && <path d="M12 5c-3-2-7-2-8 2-1 3 1 6 2 10 1 5 3 3 4-1 1-4 3-4 4 0 1 4 3 6 4 1 1-4 3-7 2-10-1-4-5-4-8-2Z" />}
    {name === "spark" && <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" /><path d="M20 3v4m-2-2h4" /></>}
    {name === "sun" && <><circle cx="12" cy="12" r="5" /><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4M10 13q2 2 4 0" /></>}
    {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>}
  </svg>;
}

