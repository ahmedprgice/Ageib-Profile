import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const LINKS = [
  ["projects", "Projects", "المشاريع"],
  ["skills", "Skills", "المهارات"],
  ["experience", "Experience", "الخبرات"],
  ["about", "About", "نبذة"],
  ["education", "Education", "التعليم"],
  ["recommendations", "Recommendations", "التوصيات"],
] as const;

export function Navigation() {
  const { language, toggleLanguage } = useLanguage();
  const en = language === "en";
  const [tone, setTone] = useState("dark");
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  // The bar takes its ink from whichever section is beneath it
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      for (const el of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) {
          setTone(el.dataset.tone!);
          setSolid(el.id !== "top");
          break;
        }
      }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", ask, { passive: true });
    const watch = new MutationObserver(ask);
    const top = document.getElementById("top");
    if (top) watch.observe(top, { attributes: true, attributeFilter: ["data-tone"] });
    return () => { removeEventListener("scroll", ask); watch.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`nav nav--${open ? "dark" : tone} ${solid && !open ? "nav--solid" : ""}`}>
      <a className="nav__logo" href="#top" onClick={() => setOpen(false)}>Ahmed Ageib</a>
      <nav className="nav__links" aria-label={en ? "Sections" : "الأقسام"}>
        {LINKS.map(([id, e, a]) => <a key={id} href={`#${id}`}>{en ? e : a}</a>)}
      </nav>
      <div className="nav__end">
        <button type="button" className="nav__lang" onClick={toggleLanguage} lang={en ? "ar" : "en"} aria-label={en ? "التبديل إلى العربية" : "Switch to English"}>
          {en ? "عربي" : "EN"}
        </button>
        <a className="nav__contact" href="#contact" onClick={() => setOpen(false)}>{en ? "Contact" : "تواصل"}</a>
        <button type="button" className="nav__menu" aria-expanded={open} aria-label={en ? "Menu" : "القائمة"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="nav__sheet" aria-label={en ? "Sections" : "الأقسام"}>
          {LINKS.map(([id, e, a]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{en ? e : a}</a>)}
        </nav>
      )}
    </header>
  );
}
