const collections = [
  {
    title: "Belgian Collection",
    image:
      "https://i.pinimg.com/1200x/da/2a/eb/da2aeb74e58f934ecd7d2c8ff9551655.jpg",
  },
  {
    title: "Luxury Truffles",
    image:
      "https://i.pinimg.com/736x/17/2d/3b/172d3b0799180e6f35c0fec32ca4589b.jpg",
  },
  {
    title: "Gift Hampers",
    image:
      "https://i.pinimg.com/736x/ec/9b/ee/ec9bee76f0a7b774a613e266abf0176f.jpg",
  },
];

function FeaturedCollections() {
  return (
    <section id="collections" className="py-24 bg-white">

      <div className="text-center mb-14">

        <h2 className="text-5xl font-bold text-[#2B1B17]">
          Featured Collections
        </h2>

        <p className="text-gray-600 mt-5">
          Discover our signature handcrafted chocolates.
        </p>

      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-8">

        {collections.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
          >

            <img
              src={item.image}
              alt={item.title}
              className="h-96 w-full object-cover group-hover:scale-110 duration-500"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-[#2B1B17]">
                {item.title}
              </h3>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FeaturedCollections;