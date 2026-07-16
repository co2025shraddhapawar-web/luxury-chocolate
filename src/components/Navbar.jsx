import { Link } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function Navbar() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <nav className="fixed w-full bg-[#2B1B17] text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <Link to="/">
          <h1 className="text-3xl font-bold text-yellow-400 cursor-pointer">
            Veloura
          </h1>
        </Link>

        <ul className="hidden md:flex gap-10 text-lg">

          <li>
            <Link to="/" className="hover:text-yellow-400">
              Home
            </Link>
          </li>

          <li>
            <a href="#collections" className="hover:text-yellow-400">
              Collections
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-400">
              About
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-400">
              Contact
            </a>
          </li>

        </ul>

        <div className="flex items-center gap-4">

          <Link to="/wishlist">

            <div className="relative cursor-pointer text-2xl">

              ❤️

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}

            </div>

          </Link>

          <Link to="/shop">
            <button className="bg-yellow-500 text-black px-5 py-2 rounded-full hover:bg-yellow-400">
              Shop
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;