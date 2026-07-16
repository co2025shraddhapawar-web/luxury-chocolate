import { FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      city: "Mumbai",
      review:
        "The chocolates were absolutely delicious and the gift box looked so luxurious. Perfect for birthdays!",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
    },
    {
      name: "Rahul Mehta",
      city: "Pune",
      review:
        "Excellent quality, premium packaging and fast delivery. Highly recommended for gifting.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
    },
    {
      name: "Ananya Kapoor",
      city: "Delhi",
      review:
        "Every chocolate tasted amazing. Beautiful presentation and outstanding customer service.",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
    },
  ];

  return (
    <section className="py-24 bg-[#FFF8F2]">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2B1B17]">
            What Our Customers Say
          </h2>

          <p className="text-gray-600 mt-4">
            Thousands of happy customers trust Veloura Chocolates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl duration-300"
            >

              <div className="flex justify-center mb-6">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400"
                />
              </div>

              <div className="flex justify-center gap-1 text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-600 text-center leading-7 italic">
                "{review.review}"
              </p>

              <h3 className="text-2xl font-bold text-center text-[#2B1B17] mt-6">
                {review.name}
              </h3>

              <p className="text-center text-gray-500">
                {review.city}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;