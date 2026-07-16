import { useNavigate } from "react-router-dom";
function BestSellers() {
  const products = [
    {
      id: 1,
      name: "Belgian Truffle Box",
      price: "₹1,299",
      image:
        "https://i.pinimg.com/1200x/a3/b0/6f/a3b06f4dcf35a8fff60b5ea2a599b1ca.jpg",
    },
    {
      id: 2,
      name: "Dark Chocolate Collection",
      price: "₹999",
      image:
        "https://i.pinimg.com/736x/a0/6a/eb/a06aebc0656dfcf9259bf4ea3482505c.jpg",
    },
    {
      id: 3,
      name: "Luxury Praline Box",
      price: "₹1,599",
      image:
        "https://m.media-amazon.com/images/I/612cbhZjMfL._AC_UL480_FMwebp_QL65_.jpg",
    },
    {
      id: 4,
      name: "Signature Gift Hamper",
      price: "₹2,499",
      image:
        "https://www.lalschocolates.com/cdn/shop/files/Xmassignaturehamper.png?v=1732602123",
    },
  ];
const navigate = useNavigate();
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2B1B17]">
            Best Sellers
          </h2>

          <p className="mt-4 text-gray-600">
            Our most loved handcrafted chocolates.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFF8F2] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-300 flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-72 object-cover hover:scale-105 duration-500"
              />

              <div className="p-6 flex flex-col flex-1 text-center">

                <h3 className="text-xl font-semibold text-[#2B1B17] min-h-[60px] flex items-center justify-center">
                  {item.name}
                </h3>

                <p className="text-yellow-700 text-2xl font-bold mt-3">
                  {item.price}
                </p>

               <button
  onClick={() => navigate("/product")}
  className="mt-auto w-full bg-[#2B1B17] text-white py-3 rounded-full hover:bg-[#4E342E] transition"
>
  Add to Cart
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;