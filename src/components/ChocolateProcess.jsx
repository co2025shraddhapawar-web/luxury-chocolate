import { FaSeedling, FaCookieBite, FaGift, FaHeart } from "react-icons/fa";

function ChocolateProcess() {
  const process = [
    {
      icon: <FaSeedling size={35} />,
      title: "Finest Cocoa",
      desc: "We carefully source premium cocoa beans from the world's best farms.",
    },
    {
      icon: <FaCookieBite size={35} />,
      title: "Handcrafted",
      desc: "Every chocolate is handcrafted by expert chocolatiers with precision.",
    },
    {
      icon: <FaGift size={35} />,
      title: "Luxury Packaging",
      desc: "Beautiful premium gift boxes designed for every special occasion.",
    },
    {
      icon: <FaHeart size={35} />,
      title: "Made With Love",
      desc: "Each creation is crafted with passion to deliver unforgettable moments.",
    },
  ];

  return (
    <section className="py-24 bg-[#FFF8F2]">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2B1B17]">
            Our Chocolate Journey
          </h2>

          <p className="text-gray-600 mt-4">
            From premium cocoa beans to luxury gifting experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {process.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 text-center shadow-lg hover:-translate-y-2 hover:shadow-2xl duration-300"
            >
              <div className="text-yellow-600 flex justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-semibold text-[#2B1B17] mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ChocolateProcess;