import foods from "./foods.json";
type prom = {
  activeState: string;
  lang: "en" | "amh";
};
export function Cards({ activeState, lang }: prom) {
  const filteredFoods = foods.filter((food) =>
    activeState === "All" ? true : food.category === activeState,
  );
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-3 gap-2 md:gap-5 lg:gap-7">
      {filteredFoods.map((food) => (
        <article
          key={food.id}
          className="flex flex-col gap-2 shadow-2xl rounded-xl p-2"
        >
          <img
            className="w-full rounded-xl min-h-40"
            src={food.image}
            alt="food img"
            loading="lazy"
          />
          <div className="flex flex-col">
            <h2 className="capitalize tracking-wider font-semibold">
              {food.name[lang]}
            </h2>
            <h2 className="text-xl">{food.price}</h2>
          </div>
        </article>
      ))}
    </section>
  );
}
