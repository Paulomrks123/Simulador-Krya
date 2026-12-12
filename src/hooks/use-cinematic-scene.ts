import { useEffect, useRef, useState } from "react";

/** DOM-only motion: scroll does not re-render React or alter layout. */
export function useCinematicScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const reduced = preference.matches || paused;
      root.dataset["motion"] = reduced ? "off" : "on";
      root.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        const bounds = scene.getBoundingClientRect();
        const offset = reduced ? 0 : Math.max(-160, Math.min(600, -bounds.top));
        scene.style.setProperty("--scene-scroll", `${offset}px`);
      });
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    const pointer = (event: PointerEvent) => {
      if (preference.matches || paused || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      root.style.setProperty("--pointer-x", `${(event.clientX / window.innerWidth - 0.5) * 12}px`);
      root.style.setProperty("--pointer-y", `${(event.clientY / window.innerHeight - 0.5) * 8}px`);
    };
    const resetPointer = () => { root.style.setProperty("--pointer-x", "0px"); root.style.setProperty("--pointer-y", "0px"); };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { (entry.target as HTMLElement).dataset["entered"] = "true"; observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    root.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    update();
    if (paused) resetPointer();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    preference.addEventListener("change", request);
    root.addEventListener("pointermove", pointer, { passive: true });
    root.addEventListener("pointerleave", resetPointer);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("scroll", request); window.removeEventListener("resize", request);
      preference.removeEventListener("change", request);
      root.removeEventListener("pointermove", pointer); root.removeEventListener("pointerleave", resetPointer);
    };
  }, [paused]);
  return { ref, paused, toggleMotion: () => setPaused((value) => !value) };
}
