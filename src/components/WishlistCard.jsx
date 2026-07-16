import { useNavigate } from "react-router-dom";

function WishlistCard({ product, removeFromWishlist }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-72 object-cover"
      />

      <div className="p-6 flex flex-col flex-1">

        <h2 className="text-2xl font-semibold text-[#2B1B17] text-center min-h-[60px] flex items-center justify-center">
          {product.name}
        </h2>

        <p className="text-center text-2xl font-bold text-[#B8860B] mt-3">
          {product.price}
        </p>

        <div className="mt-auto pt-6 flex gap-3">

          {/* Add to Cart Button */}
          <button
            onClick={() => navigate("/product")}
            className="flex-1 bg-[#2B1B17] text-white py-3 rounded-full hover:bg-[#4E342E] transition"
          >
            Add to Cart
          </button>

          {/* Remove Button */}
          <button
            onClick={() => removeFromWishlist(product.id)}
            className="flex-1 bg-red-500 text-white py-3 rounded-full hover:bg-red-600 transition"
          >
            Remove
          </button>

        </div>

      </div>

    </div>
  );
}

export default WishlistCard;