import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#1F120F] text-white">

      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-yellow-400">
            Veloura
          </h2>

          <p className="mt-5 text-gray-300 leading-7">
            Premium handcrafted chocolates made with the finest Belgian cocoa.
            Luxury gifting for every celebration.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="#collections">Collections</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <p className="text-gray-300">Mumbai, India</p>
          <p className="text-gray-300 mt-3">
            {/* hello@veloura.com */}
            <a href="mailto:hello@veloura.com">
              hello@veloura.com  
            </a>
          </p>
          <p className="text-gray-300 mt-3">
            +91 98765 43210
          </p>
        </div>

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-4 text-2xl">

            <a
              href="#"
              className="bg-[#2B1B17] p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="bg-[#2B1B17] p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="bg-[#2B1B17] p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="bg-[#2B1B17] p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-700 py-6 text-center text-gray-400">
        © 2026 Veloura Chocolates. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;