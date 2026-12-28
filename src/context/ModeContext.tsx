import { createContext, useContext, useEffect, useState } from "react";

/** The two sides of the work. The mode sets the accent colour, what the laptop shows and the story copy. */
export type Mode = "software" | "data";
export const ACCENT: Record<Mode, string> = { software: "#3a66ff", data: "#00b98a" };

const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void } | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("software");
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export const useMode = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMode must be used inside ModeProvider");
  return c;
};
