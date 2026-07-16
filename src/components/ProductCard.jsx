import { useContext } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";

function ProductCard({ product }) {

  const { addToWishlist } = useContext(WishlistContext);

  return (

    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300 flex flex-col h-full">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-72 object-cover hover:scale-105 duration-500"
      />

      <div className="p-6 flex flex-col flex-1">

        <h3 className="text-2xl font-semibold text-center min-h-[64px] flex items-center justify-center text-[#2B1B17]">
          {product.name}
        </h3>

        <div className="flex justify-center items-center gap-1 mt-3 h-6">

          {[1,2,3,4,5].map((star)=>

            star<=product.rating?

            <FaStar key={star} className="text-yellow-500"/>

            :

            <FaRegStar key={star} className="text-gray-300"/>

          )}

        </div>

        <p className="text-2xl font-bold text-[#B8860B] text-center mt-3 h-8">
          {product.price}
        </p>

        <div className="mt-auto pt-6 flex gap-3">

          <button
            onClick={() => addToWishlist(product)}
            className="flex-1 bg-[#2B1B17] text-white py-3 rounded-full hover:bg-[#4E342E]"
          >
            ❤️ Wishlist
          </button>

          <button
            className="flex-1 border border-[#2B1B17] py-3 rounded-full hover:bg-[#2B1B17] hover:text-white"
          >
            Details
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProductCard;