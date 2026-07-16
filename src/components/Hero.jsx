import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-[#FFF8F2] min-h-screen flex items-center pt-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-8 items-center">

        <div>

          <p className="uppercase tracking-[5px] text-yellow-700 font-semibold">
            Luxury Homemade Chocolate 
          </p>

          <h1 className="text-6xl font-bold text-[#2B1B17] mt-6 leading-tight">
            Premium Chocolate
            <br />
            Crafted To
            <span className="text-yellow-600"> Perfection</span>
          </h1>

          <p className="text-gray-600 text-lg mt-8 leading-8">
            Experience handcrafted Belgian chocolates made from the world's
            finest cocoa beans. Curated gift boxes designed for every
            celebration.
          </p>

          <div className="mt-10 flex gap-5">

            <Link to="/shop">
              <button className="bg-[#2B1B17] text-white px-8 py-4 rounded-full hover:bg-yellow-600 transition">
                Shop Now
              </button>
            </Link>

            <button className="border-2 border-[#2B1B17] px-8 py-4 rounded-full hover:bg-[#2B1B17] hover:text-white transition">
              Explore
            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800"
            alt="Luxury Chocolate"
            className="rounded-3xl shadow-2xl w-[500px] h-[600px] object-cover hover:scale-105 duration-500"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;