import { useState, useEffect, useRef } from "react";
import { DIGITS, WHITE } from "../constants";
import { useMobile } from "./MobileContext";

const toRad = (deg) => (deg * Math.PI) / 180;

function MiniClock({ h, m, size }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 1;
  const len = r * 0.76;
  const sw = Math.max(1.5, size * 0.055);

  const pt = (angle) => ({
    x: cx + Math.sin(toRad(angle)) * len,
    y: cy - Math.cos(toRad(angle)) * len,
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: "block" }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={WHITE}
        strokeWidth="0.8"
        strokeOpacity="0.25"
      />
      {h !== 999 && (
        <line
          x1={cx}
          y1={cy}
          x2={pt(h).x}
          y2={pt(h).y}
          stroke={WHITE}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      )}
      {m !== 999 && (
        <line
          x1={cx}
          y1={cy}
          x2={pt(m).x}
          y2={pt(m).y}
          stroke={WHITE}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      )}
      <circle cx={cx} cy={cy} r={sw * 0.8} fill={WHITE} />
    </svg>
  );
}

function DigitBlock({ digit, cellSize }) {
  const matrix = DIGITS[digit] || DIGITS[0];
  const flatCells = matrix.flat();

  return (
    <div className="grid grid-cols-4">
      {flatCells.map(([h, m], i) => (
        <MiniClock key={i} h={h} m={m} size={cellSize} />
      ))}
    </div>
  );
}

function Colon({ cellSize, blink, isMobile }) {
  const totalH = cellSize;
  const dotSize = cellSize * 0.38;
  return (
    <div
      style={{
        height: totalH,
        width: cellSize * 0.8,
        display: "flex",
        flexDirection: isMobile ? "row" : "column",
        alignItems: "center",
        justifyContent: "center",
        gap: cellSize * 1.2,
        flexShrink: 0,
      }}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            background: blink ? WHITE : "transparent",
            border: `1.5px solid ${WHITE}`,
            opacity: blink ? 1 : 0.4,
            transition: "all 0.15s ease",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

export default function Clock() {
  const isMobile = useMobile();
  const [time, setTime] = useState(new Date());
  const [blink, setBlink] = useState(true);
  const containerRef = useRef();

  useEffect(() => {
    const tick = setInterval(() => {
      setTime(new Date());
      setBlink((b) => !b);
    }, 1000);

    return () => {
      clearInterval(tick);
    };
  }, []);
  const t = time.toLocaleTimeString("en-US", {
    timeZone: "Africa/Lagos",
    timeZoneName: "short",
  });
  const arr = t.split(":");

  const hr = arr[0];
  const mn = arr[1];
  const d0 = Math.floor(hr / 10);
  const d1 = hr % 10;
  const d2 = Math.floor(mn / 10);
  const d3 = mn % 10;

  const cellSize = isMobile ? 30 : 40;
  return (
    <div
      ref={containerRef}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2rem",
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        <div className="flex gap-3">
          <DigitBlock digit={d0} cellSize={cellSize} data-digit-block />
          <DigitBlock digit={d1} cellSize={cellSize} data-digit-block />
        </div>
        <Colon
          cellSize={cellSize}
          blink={blink}
          isMobile={isMobile}
          data-digit-block
        />
        <div className="flex gap-3">
          <DigitBlock digit={d2} cellSize={cellSize} data-digit-block />
          <DigitBlock digit={d3} cellSize={cellSize} data-digit-block />
        </div>
      </div>
    </div>
  );
}
