"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const r = document.documentElement;
    const dark = r.dataset.theme
      ? r.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    r.dataset.theme = dark ? "light" : "dark";
  };
  return (
    <button id="theme" onClick={toggle} aria-label="Toggle dark mode">
      ◐
    </button>
  );
}
