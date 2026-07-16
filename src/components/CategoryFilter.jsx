function CategoryFilter({ selected, setSelected }) {
  const categories = [
    "All",
    "Belgian",
    "Dark",
    "Milk",
    "White",
    "Truffles",
    "Gift Boxes",
    "Corporate",
    "Wedding",
  ];

  return (
    <section className="pb-10 bg-white">
      <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-center gap-4">

        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setSelected(item)}
            className={`px-6 py-3 rounded-full border transition ${
              selected === item
                ? "bg-[#2B1B17] text-white"
                : "bg-white text-[#2B1B17]"
            }`}
          >
            {item}
          </button>
        ))}

      </div>
    </section>
  );
}

export default CategoryFilter;