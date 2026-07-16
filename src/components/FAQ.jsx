import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQ() {
  const faqs = [
    {
      question: "What makes Veloura chocolates premium?",
      answer:
        "Our chocolates are handcrafted using the finest Belgian cocoa and premium natural ingredients, ensuring exceptional taste and quality.",
    },
    {
      question: "Do you offer gift wrapping?",
      answer:
        "Yes! Every gift box comes in elegant luxury packaging, perfect for birthdays, anniversaries, weddings, and corporate gifting.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Orders are generally delivered within 2–5 business days depending on your location.",
    },
    {
      question: "Do you have sugar-free chocolates?",
      answer:
        "Yes, we offer a premium range of sugar-free and dark chocolate collections.",
    },
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-[#2B1B17]">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-4">
            Everything you need to know about our chocolates.
          </p>
        </div>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-2xl mb-5 shadow-sm"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-5 text-left"
            >
              <span className="font-semibold text-lg text-[#2B1B17]">
                {faq.question}
              </span>

              {active === index ? <FaMinus /> : <FaPlus />}
            </button>

            {active === index && (
              <div className="px-6 pb-6 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}

export default FAQ;