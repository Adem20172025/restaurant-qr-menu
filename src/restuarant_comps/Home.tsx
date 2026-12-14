import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faList,
  faMugHot,
  faBowlFood,
  faGlassWhiskey,
} from "@fortawesome/free-solid-svg-icons";
type props = {
  setActive: (category: string) => void;
  activeState: string;
  lang: "en" | "amh";
};
export function Home({ setActive, activeState, lang }: props) {
  return (
    <section className="p-2.5 pt-5">
      <h1 className=" text-center text-5xl mb-8 font-semibold tracking-widest text-cyan-600">{lang === "en" ? "OUR MENU": "የእኛ ምናሌ"}</h1>
      <img
        className="w-full rounded-xl max-h-50 lg:hidden"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwe8YmXO8LpoInehMAuGaqCS-9_8gXPttb2lk8d136WQ&s=10"
        alt="food img"
      />
      <section className="w-full lg:flex lg:items-center lg:justify-center">
        <nav className="flex text-sm font-semibold items-center justify-between p-3 px-0 pt-4 gap-2 lg:w-2/3 lg:my-8">
          <div
            onClick={() => setActive("All")}
            className={`bg-black/10 p-1 px-2 md:px-4 md:py-2 tracking-widest md:font-light md:text-xl rounded-xl cursor-pointer flex items-center gap-1.5 ${activeState === "All" ? "bg-cyan-300" : ""}`}
          >
            <FontAwesomeIcon icon={faList} />
            {lang === "en" ? "All" : "ሁሉም"}
          </div>
          <div
            onClick={() => setActive("Breakfast")}
            className={`bg-black/10 p-1 px-2 md:px-4 md:font-light md:py-2 tracking-widest md:text-xl rounded-xl cursor-pointer flex items-center gap-1.5 ${activeState === "Breakfast" ? "bg-cyan-300" : ""}`}
          >
            <FontAwesomeIcon icon={faMugHot} />
            {lang === "en" ? "Breakfast" : "	ቁርስ"}
          </div>
          <div
            onClick={() => setActive("Main dishes")}
            className={`bg-black/10 p-1 px-2 rounded-xl md:font-light md:px-4 tracking-widest md:py-2 md:text-xl cursor-pointer flex items-center gap-1.5 ${activeState === "Main dishes" ? "bg-cyan-300" : ""} truncate`}
          >
            <FontAwesomeIcon icon={faBowlFood} />
            {lang === "en" ? "Main dishes" : "ዋና ምግቦች"}
          </div>
          <div
            onClick={() => setActive("Drinks")}
            className={`bg-black/10 p-1 px-2 md:px-4 md:font-light md:py-2 md:text-xl tracking-widest rounded-xl cursor-pointer flex items-center gap-1.5 ${activeState === "Drinks" ? "bg-cyan-300" : ""}`}
          >
            <FontAwesomeIcon icon={faGlassWhiskey} />
            {lang === "en" ? "Drinks" : "	መጠጦች"}
          </div>
        </nav>
      </section>
    </section>
  );
}
