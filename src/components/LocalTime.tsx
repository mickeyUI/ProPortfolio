import { useEffect, useState } from "react";
import { profile } from "../data";

export default function LocalTime({ className = "" }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {fmt} <span className="text-neutral-500">EAT</span>
    </span>
  );
}
