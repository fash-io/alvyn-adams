import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, WHITE } from "../constants";

const marqueeText =
  "   FULL STACK DEVELOPMENT · UI/UX DESIGN · BRAND DESIGN · SYSTEM DESIGN · CREATIVE DEVELOPER · NEXT.JS · NESTJS · GRAPHIC DESIGN · PRODUCT THINKING · API DEVELOPMENT · FULL STACK DEVELOPMENT · UI/UX DESIGN · BRAND DESIGN · SYSTEM DESIGN · CREATIVE DEVELOPER · NEXT.JS · NESTJS · GRAPHIC DESIGN · PRODUCT THINKING · API DEVELOPMENT · ";

export default function Marquee() {
  const marqueeRef = useRef(null);

  useGSAP(() => {
    if (!marqueeRef.current) return;

    const marquee = marqueeRef.current;
    gsap.to(marquee, {
      x: -marquee.offsetWidth / 2,
      duration: 30,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <div
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        borderBottom: `1px solid ${BLACK}`,
        borderTop: `1px solid ${BLACK}`,
        background: BLACK,
        color: WHITE,
        padding: "1rem 0",
        zIndex: 10,
      }}
    >
      <span
        ref={marqueeRef}
        style={{
          display: "inline-block",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "1.1rem",
          letterSpacing: "0.2em",
        }}
      >
        {marqueeText}
      </span>
    </div>
  );
}
