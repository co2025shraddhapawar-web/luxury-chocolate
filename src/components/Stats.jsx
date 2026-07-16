import { FaUsers, FaGift, FaStar, FaGlobe } from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUsers />,
      number: "15K+",
      title: "Happy Customers",
    },
    {
      icon: <FaGift />,
      number: "500+",
      title: "Gift Boxes Delivered",
    },
    {
      icon: <FaStar />,
      number: "4.9",
      title: "Customer Rating",
    },
    {
      icon: <FaGlobe />,
      number: "20+",
      title: "Cities Served",
    },
  ];

  return (
    <section className="py-24 bg-[#2B1B17] text-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Our Achievements
          </h2>

          <p className="mt-4 text-gray-300">
            A legacy of luxury, quality, and unforgettable gifting.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#4E342E] rounded-3xl p-10 text-center hover:scale-105 duration-300 shadow-xl"
            >

              <div className="text-yellow-400 text-5xl flex justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-5xl font-bold text-yellow-400">
                {item.number}
              </h3>

              <p className="mt-4 text-xl">
                {item.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;