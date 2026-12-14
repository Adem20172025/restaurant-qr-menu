import { useState } from "react";
import { Home } from "./restuarant_comps/Home";
import { Navbar } from "./restuarant_comps/Navbar";
import { Cards } from "./restuarant_comps/cards";
export default function App() {
  const [dark, setDark] = useState(false);
  function toggleTheme(): void {
    setDark((prev) => !prev);
  }
  const [activeState, setActiveState] = useState("All");
  const [lang, setLange] = useState<"en" | "amh">("en");

  return (
    <main
      className={`overflow-x-hidden ${dark ? "bg-black/85 text-white" : "bg-white"} min-h-screen`}
    >
      <Navbar
        toggleTheme={toggleTheme}
        dark={dark}
        setLang={setLange}
        lang={lang}
      />
      <Home setActive={setActiveState} activeState={activeState} lang={lang} />
      <Cards activeState={activeState} lang={lang} />
    </main>
  );
}
