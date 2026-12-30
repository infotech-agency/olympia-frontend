"use client";

import { useEffect } from "react";

// "top": transparent over the video. "scrolled": white.
const css = `
header[data-nav] {
  position: fixed !important;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: background-color .3s, box-shadow .3s, color .3s;
}
header[data-nav="scrolled"] {
  background: #fff !important;
  box-shadow: 0 2px 16px rgba(0, 0, 0, .08);
}
/* An open mobile menu keeps the normal colours so its links stay readable. */
header[data-nav="top"]:has([aria-expanded="true"]) {
  background: #fff !important;
}
header[data-nav="top"]:not(:has([aria-expanded="true"])) {
  background: linear-gradient(rgba(5, 15, 30, .55), transparent) !important;
  border-color: transparent !important;
  box-shadow: none !important;
  color: #fff;
}
header[data-nav="top"]:not(:has([aria-expanded="true"])) :is(a, button, svg):not(.button) {
  color: #fff;
}
`;

export function TransparentHeader() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const update = () => {
      header.setAttribute("data-nav", window.scrollY > 40 ? "scrolled" : "top");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      header.removeAttribute("data-nav");
    };
  }, []);

  return <style>{css}</style>;
}