import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useCartStore from "../store/cartStore";
import toast from "react-hot-toast";

function ProductCard({ product }) {
  const navigate = useNavigate()
    const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden" onClick={()=>navigate(`/product/${product.id}`,
      {state:{product}}
    )}>
      {/* {product.title} */}
      <div className="relative aspect-square bg-gray-50">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-contain p-4"
          loading="lazy"
        />

        {product.discount && (
          <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
            {product.discount}% OFF
          </span>
        )}
      </div>

      {/* Details */}
      <div className="p-3 space-y-2">
        <h3 className="text-sm font-medium line-clamp-2 text-gray-800">
          {product.title}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-black">
            ₹{product.price.toLocaleString()}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

       <button
  onClick={(e) => {
    e.stopPropagation();   // 🚫 stop navigation
    const result = addToCart(product)  // ✅ add to cart only
          if (result === "added") {
          toast.success("Item added to cart");
        } else {
          toast("Quantity increased");
        }
  }}
  className="w-full mt-2 bg-[#0c5273] text-white text-sm py-2 rounded-lg hover:bg-[#09435f] transition"
>
  Add to Cart
</button>
      </div>
    </div>
  );
}


export default ProductCard