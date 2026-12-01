import { useEffect, useRef } from "react";
import gsap from "gsap";

// Elements that should trigger the hover state. Add a
// data-cursor="hover" attribute to anything else that needs it.
const HOVER_SELECTOR = "a, button, [data-cursor='hover']";

export default function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    // No real cursor on touch/coarse-pointer devices — don't mount
    // any of this, and don't kill the native cursor for them.
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!isFinePointer) return;

    const cursor = cursorRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let x = mouseX;
    let y = mouseY;

    const quickX = gsap.quickSetter(cursor, "x", "px");
    const quickY = gsap.quickSetter(cursor, "y", "px");

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onDocLeave = () => {
      cursor.style.opacity = 0;
    };
    const onDocEnter = () => {
      cursor.style.opacity = 1;
    };

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", onDocLeave);
    document.documentElement.addEventListener("mouseenter", onDocEnter);

    const tick = () => {
      x += (mouseX - x) * 0.22;
      y += (mouseY - y) * 0.22;
      quickX(x);
      quickY(y);
    };
    gsap.ticker.add(tick);

    // Delegated hover detection — works for elements that don't
    // exist yet at mount (mapped lists, conditionally rendered
    // nav, anything added later). No need to re-query the DOM.
    let hoverTarget = null;

    const enterTween = () =>
      gsap.to(cursor, {
        scale: 1.5,
        rotate: 15,
        duration: 0.2,
        ease: "power3.out",
      });

    const leaveTween = () =>
      gsap.to(cursor, {
        scale: 1,
        rotate: 0,
        duration: 0.2,
        ease: "power3.out",
      });

    const onPointerOver = (e) => {
      const match = e.target.closest(HOVER_SELECTOR);
      if (!match || match === hoverTarget) return;
      hoverTarget = match;
      enterTween();
    };

    const onPointerOut = (e) => {
      if (!hoverTarget) return;
      // Only fire leave once we've actually left the matched element
      // (its subtree, not just a child boundary).
      if (hoverTarget.contains(e.relatedTarget)) return;
      hoverTarget = null;
      leaveTween();
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);

    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", onDocLeave);
      document.documentElement.removeEventListener("mouseenter", onDocEnter);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      <style>
        {`
          @media (hover: hover) and (pointer: fine) {
            * {
              cursor: none;
            }
          }
        `}
      </style>

      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 99999,
          pointerEvents: "none",
          transform: "translate(-2px, -2px)",
          willChange: "transform",
          opacity: 0,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M5 4L22 12L14 15L11 23L5 4Z"
            fill="white"
            stroke="black"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
