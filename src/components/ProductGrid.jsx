import chocolates from "../data/chocolates";
import ProductCard from "./ProductCard";

function ProductGrid({ selected, search }) {

  const filtered = chocolates.filter((item) => {

    const categoryMatch =
      selected === "All" || item.category === selected;

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;

  });

  return (
    <section className="py-16 bg-[#FFF8F2]">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

          {filtered.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default ProductGrid;