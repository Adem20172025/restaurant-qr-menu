import logo from "/assets/react.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
type childProps = {
  toggleTheme: () => void;
  dark: boolean;
  setLang: (name: "en" | "amh") => void;
  lang: string;
};
export function Navbar({ toggleTheme, dark, setLang, lang }: childProps) {
  return (
    <header className=" flex items-center justify-between px-4 py-8 h-15 relative border-b-2 border-b-black/20 lg:px-13 lg:pt-10">
      <img src={logo} alt="my logo" />

      <nav className="flex gap-5 items-center">
        <div className="flex flex-col">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as "en" | "amh")}
            className="outline-0 bg-black/5 p-1 rounded-sm px-3"
            name="language"
            id="langs"
          >
            <option
              value="en"
              className={`text-sm font-semibold ${dark ? "bg-black" : "bg-white"}`}
            >
              English
            </option>
            <option
              value="amh"
              className={`text-sm font-semibold ${dark ? "bg-black" : "bg-white"}`}
            >
              አማርኛ
            </option>
          </select>
        </div>
        <FontAwesomeIcon
          onClick={toggleTheme}
          className={`text-xl cursor-pointer text-orange-400 `}
          icon={dark ? faMoon : faSun}
        />
      </nav>
    </header>
  );
}
