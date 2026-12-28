import { useLanguage } from "../context/LanguageContext";
import { useMode, type Mode } from "../context/ModeContext";

const LABEL: Record<Mode, [string, string]> = { software: ["Software", "برمجيات"], data: ["Data", "بيانات"] };

/** Shows either side of the work: changes what the laptop shows and the accent colour. */
export function ModeSwitch() {
  const { language } = useLanguage();
  const { mode, setMode } = useMode();
  return (
    <div className="switch" role="radiogroup" aria-label={language === "en" ? "Show my work in" : "اعرض أعمالي في"}>
      {(Object.keys(LABEL) as Mode[]).map((m) => (
        <button key={m} type="button" role="radio" aria-checked={m === mode} onClick={() => setMode(m)}>
          {LABEL[m][language === "en" ? 0 : 1]}
        </button>
      ))}
    </div>
  );
}
