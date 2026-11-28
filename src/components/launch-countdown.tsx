import { useEffect, useState } from "react";

const launchDate = "2026-12-31T00:00:00+05:30";
const launchTime = new Date(launchDate).getTime();

export function LaunchCountdown() {
  // Keep prerendered HTML and the initial client render identical.
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const seconds = Math.max(0, Math.ceil((launchTime - Date.now()) / 1000));
      setRemaining(seconds);
      return seconds;
    };

    if (update() === 0) return;
    const interval = window.setInterval(() => {
      if (update() === 0) window.clearInterval(interval);
    }, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const units = [
    {
      label: "Days",
      value: remaining === null ? null : Math.floor(remaining / 86400),
    },
    {
      label: "Hours",
      value: remaining === null ? null : Math.floor((remaining % 86400) / 3600),
    },
    {
      label: "Minutes",
      value: remaining === null ? null : Math.floor((remaining % 3600) / 60),
    },
    { label: "Seconds", value: remaining === null ? null : remaining % 60 },
  ];

  return (
    <div className="launch-countdown">
      <p className="countdown-heading" id="countdown-heading">
        The countdown is on
      </p>
      <div
        className="countdown-units"
        role="timer"
        aria-labelledby="countdown-heading"
        aria-live="off"
        aria-atomic="true"
      >
        {units.map(({ label, value }) => (
          <div className="countdown-unit" key={label}>
            <span className="countdown-value">
              {value === null ? "--" : String(value).padStart(2, "0")}
            </span>
            <span className="countdown-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-date">
        {remaining === 0 ? (
          "The countdown is complete. Stay tuned for what's next."
        ) : (
          <>
            Counting down to{" "}
            <time dateTime={launchDate}>31 Dec 2026 · 12:00 AM IST</time>
          </>
        )}
      </p>
    </div>
  );
}
