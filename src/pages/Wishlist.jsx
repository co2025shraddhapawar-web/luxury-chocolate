import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WishlistCard from "../components/WishlistCard";

import { WishlistContext } from "../context/WishlistContext";

function Wishlist() {

  const navigate = useNavigate();

  const { wishlist, removeFromWishlist } =
    useContext(WishlistContext);

  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-[#FFF8F2] min-h-screen">

        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-5xl font-bold text-center text-[#2B1B17] mb-14">
            My Wishlist ❤️
          </h1>

          {wishlist.length === 0 ? (

            <div className="text-center">

              <h2 className="text-4xl mb-6">
                ❤️
              </h2>

              <p className="text-gray-600 text-xl">
                Your wishlist is empty.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-8 bg-[#2B1B17] text-white px-8 py-3 rounded-full hover:bg-[#4E342E]"
              >
                Shop Now
              </button>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {wishlist.map((product) => (

                <WishlistCard
                  key={product.id}
                  product={product}
                  removeFromWishlist={removeFromWishlist}
                />

              ))}

            </div>

          )}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Wishlist;