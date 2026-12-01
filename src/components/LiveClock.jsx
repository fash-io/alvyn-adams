import { useEffect, useState } from "react";
import { MID } from "../constants";

export function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Space Mono', monospace",
        textAlign: "right",
        lineHeight: 1.4,
      }}
    >
      <div
        style={{
          fontSize: "0.6rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: MID,
        }}
      >
        Abuja, Nigeria
      </div>
      <div
        style={{
          fontSize: "1rem",
          letterSpacing: "0.08em",
          color: "#888",
          marginTop: "0.25rem",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {time}
      </div>
    </div>
  );
}
