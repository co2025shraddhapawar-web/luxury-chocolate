import { useNavigate } from "react-router-dom";
function GiftBoxes() {
  const gifts = [
    {
      title: "Birthday Hamper",
      price: "₹2,899",
      image:
        "https://i.pinimg.com/736x/62/ca/72/62ca7259a8d0bb013dfc77c194b435a6.jpg",
    },
    {
      title: "Luxury Gift Box",
      price: "₹3,499",
      image:
        "https://i.pinimg.com/1200x/a5/83/37/a5833762bf38afbbc0544a5ed0f16746.jpg",
    },
    {
      title: "Corporate Hamper",
      price: "₹4,299",
      image:
        "https://i.pinimg.com/1200x/dc/7a/9f/dc7a9f8718e9c341bbda3aee9968e3aa.jpg",
    },
  ];
const navigate = useNavigate();
  return (
    <section className="py-24 bg-[#FFF8F2]">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2B1B17]">
            Premium Gift Boxes
          </h2>

          <p className="text-gray-600 mt-4">
            Elegant handcrafted chocolate hampers for every celebration.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {gifts.map((gift, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <img
                src={gift.image}
                alt={gift.title}
                className="w-full h-80 object-cover hover:scale-105 duration-500"
              />

              <div className="p-6">

                <h3 className="text-2xl font-semibold text-[#2B1B17]">
                  {gift.title}
                </h3>

                <p className="text-[#B8860B] text-xl mt-2 font-bold">
                  {gift.price}
                </p>

                <button 
                onClick={() => navigate("/shop")}
                className="mt-6 w-full bg-[#2B1B17] text-white py-3 rounded-full hover:bg-[#4E342E] transition">
                  View Collection
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default GiftBoxes;