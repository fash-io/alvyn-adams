import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, BORDER, MID, skills, tools } from "../constants";
import { useMobile } from "./MobileContext";

export default function SkillsSection() {
  const containerRef = useRef(null);
  const iconsRef = useRef(null);
  const isMobile = useMobile();

  useGSAP(() => {
    gsap.set(containerRef.current?.querySelectorAll("[data-skill-item]"), {
      opacity: 0,
      y: 20,
    });
    gsap.set(containerRef.current?.querySelectorAll("[data-skill-icons] img"), {
      xPercent: -600,
      rotate: -35,
    });

    const skilsTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 50%",
        once: true,
      },
    });

    skilsTl.to(containerRef.current?.querySelectorAll("[data-skill-item]"), {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
    });

    if (isMobile) {
      const icons = gsap.utils.toArray(
        iconsRef.current.querySelectorAll("img"),
      );

      gsap.from([...icons.sort(() => Math.random() - 0.5)], {
        xPercent: 100,
        stagger: 0.09,
        scrollTrigger: {
          trigger: iconsRef.current,
          start: "top 50%",
        },
        ease: "power2.out",
      });
    } else {
      containerRef.current
        .querySelectorAll("[data-skill-item]")
        .forEach((item) => {
          const tl = gsap.timeline({ paused: true });

          tl.to(item.querySelector("[data-item]"), {
            xPercent: 100,
            ease: "power2.out",
            duration: 0.8,
          }).to(
            item.querySelectorAll("img"),
            {
              xPercent: 0,
              rotate: 0,
              ease: "back.out",
              duration: 0.8,
              stagger: 0.1,
            },
            "0.2",
          );

          gsap.utils.toArray(item.querySelectorAll("img")).forEach((icon) => {
            const itl = gsap.timeline({ paused: true });
            itl.to(icon.parentElement, {
              zIndex: 10,
              duration: 0,
            });
            itl.to(
              icon.parentElement,
              {
                scale: 1.6,
                rotate: 10,
                ease: "elastic.out",
              },
              "<",
            );

            icon.addEventListener("mouseenter", () => {
              itl.play();
            });

            icon.addEventListener("mouseleave", () => {
              itl.reverse();
            });
          });

          item.addEventListener("mouseenter", () => {
            tl.play();
          });

          item.addEventListener("mouseleave", () => {
            tl.reverse();
          });
        });
    }
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          borderBottom: isMobile ? "none" : `1px solid ${BLACK}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "5rem 3rem",
            borderRight: `1px solid ${BLACK}`,
          }}
        >
          <div
            className="pix"
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: MID,
              marginBottom: "2rem",
            }}
          >
            04 / Training.tsx
          </div>
          <div
            className="font-heading"
            style={{
              fontSize: "clamp(3rem, 6vw, 7rem)",
              lineHeight: 0.9,
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <div>
              SKILLS
              <br />
              &amp;
              <br />
              TOOLS.
            </div>
            <div className="rotate-12 hover:scale-150 hover:rotate-0 duration-300 w-fit mx-auto group">
              <img
                src="/jack.png"
                style={{
                  width: "15rem",
                }}
                className="object-cover"
              />
              <img
                src="/jack_color.png"
                style={{
                  width: "15rem",
                }}
                className="object-cover absolute inset-0 group-hover:opacity-100 opacity-0 duration-300"
              />
            </div>
            <span
              style={{
                textAlign: "right",
                display: "block",
                color: "transparent",
                WebkitTextStroke: `${isMobile ? "1" : "2"}px ${BLACK}`,
                overflow: "hidden",
              }}
            >
              JACK OF <br /> ALL <br /> TRADES
            </span>
          </div>
        </div>

        <div style={{ padding: "5rem 3rem" }}>
          {skills.map((s, i) => (
            <div
              key={i}
              data-skill-item
              style={{
                padding: "2.5rem 0",
                borderBottom:
                  i !== skills.length - 1 ? `1px solid ${BORDER}` : "none",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="flex gap-2 absolute overflow-hidden h-full items-center top-0 w-full"
                data-skill-icons
              >
                {s.icons.map((icon, i) => (
                  <div className="overflow-hiden" key={i}>
                    <img
                      src={tools[icon].icon}
                      className="h-14 object-contain"
                    />
                  </div>
                ))}
              </div>
              <div data-item>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(1.5rem, 3vw, 3rem)",
                    lineHeight: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {s.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.7rem",
                    color: MID,
                    marginTop: "0.5rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  {s.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {isMobile && (
        <div
          style={{
            display: "flex",
            gap: "2rem",
            padding: "2rem 0.5rem",
            flexWrap: "wrap",
            background: BLACK,
            justifyContent: "center",
            position: "relative",
            borderRadius: "25px",
          }}
          ref={iconsRef}
          className="m-2 md:mt-40"
        >
          <h1
            style={{
              textAlign: "center",
              fontSize: "clamp(8rem, 100vw, 8rem)",
              color: "transparent",
              WebkitTextStroke: `1.5px ${BLACK}`,
              zIndex: -1,
            }}
            className="abs-x-center bottom-[80%]"
          >
            TOOLS
          </h1>
          {tools.map((tool, i) => (
            <div
              key={i}
              style={{
                height: "4rem",
                overflow: "hidden",
              }}
            >
              <img src={tool.icon} className=" h-full object-contain" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
