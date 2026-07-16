import { FaLeaf, FaGift, FaMedal, FaHeart } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaLeaf size={35} />,
      title: "Finest Cocoa",
      text: "Made using premium Belgian cocoa beans.",
    },
    {
      icon: <FaGift size={35} />,
      title: "Luxury Packaging",
      text: "Elegant gift boxes for every celebration.",
    },
    {
      icon: <FaMedal size={35} />,
      title: "Award Winning",
      text: "Recognized for exceptional taste and quality.",
    },
    {
      icon: <FaHeart size={35} />,
      title: "Handcrafted",
      text: "Every chocolate is handmade with love.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FFF8F2]">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-center text-5xl font-bold text-[#2B1B17] mb-16">
          Why Choose Veloura?
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-3xl p-8 text-center shadow-lg hover:-translate-y-3 duration-300"
            >

              <div className="text-yellow-600 flex justify-center mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-[#2B1B17]">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.text}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;