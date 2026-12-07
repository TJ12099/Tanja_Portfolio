import { useEffect, useState } from "react";
import avatarUrl from "../assets/avatar.png";

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduce(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduce;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(from, to, amount) {
  return from + (to - from) * amount;
}

function easeOut(amount) {
  return 1 - (1 - amount) ** 3;
}

function easeInOut(amount) {
  return amount < 0.5
    ? 2 * amount * amount
    : 1 - ((-2 * amount + 2) ** 2) / 2;
}

export default function Portrait({ slotRef, skipIntro }) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = document.querySelector(".portrait");
    const slot = slotRef.current;
    if (!el || !slot) return;

    if (reduce) {
      slot.classList.add("is-filled");
      return () => slot.classList.remove("is-filled");
    }

    const started = skipIntro ? performance.now() - 1400 : performance.now();
    let frame = 0;
    let introRunning = !skipIntro;

    const place = (now) => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const slotBox = slot.getBoundingClientRect();
      const intro = easeOut(clamp((now - started) / 1200, 0, 1));

      const isTablet = viewportWidth > 640 && viewportWidth <= 1024;
      const heroHeight =
        viewportHeight *
        (viewportWidth <= 640 ? 0.88 : isTablet ? 0.92 : 0.9);
      const heroWidth = Math.min(heroHeight * (633 / 692), viewportWidth * 0.92);
      const heroLeft = (viewportWidth - heroWidth) / 2;
      const heroTop = viewportHeight - heroHeight;

      const slotDocTop = slotBox.top + window.scrollY;
      const travelStart = isTablet ? 4 : 8;
      const travelEnd = Math.max(
        travelStart + (isTablet ? 160 : 80),
        slotDocTop - viewportHeight * (isTablet ? 0.52 : 0.45),
      );
      const travel = easeInOut(
        clamp((window.scrollY - travelStart) / (travelEnd - travelStart), 0, 1),
      );

      if (travel >= 1) {
        slot.classList.add("is-filled");
        el.style.visibility = "hidden";
        return;
      }

      slot.classList.remove("is-filled");
      const parkedLeft = lerp(viewportWidth + 48, heroLeft, intro);
      const left = lerp(parkedLeft, slotBox.left, travel);
      const top = lerp(heroTop, slotBox.top, travel);
      const width = lerp(heroWidth, slotBox.width || heroWidth, travel);
      const height = lerp(heroHeight, slotBox.height || heroHeight, travel);

      el.style.width = `${width}px`;
      el.style.height = `${height}px`;
      el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      el.style.visibility = "visible";
    };

    const runIntro = (now) => {
      place(now);
      if (now - started < 1200) frame = window.requestAnimationFrame(runIntro);
      else introRunning = false;
    };

    const onScroll = () => {
      if (introRunning) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(place);
    };

    frame = window.requestAnimationFrame(skipIntro ? place : runIntro);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const observer = new ResizeObserver(onScroll);
    observer.observe(slot);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      slot.classList.remove("is-filled");
    };
  }, [reduce, skipIntro, slotRef]);

  if (reduce) return null;

  return (
    <div className="portrait">
      <img src={avatarUrl} alt="" width="633" height="692" />
    </div>
  );
}

export { avatarUrl };
