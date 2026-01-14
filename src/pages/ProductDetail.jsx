import { useParams, useLocation } from "react-router-dom";
import ImageGallery from "../components/ImageGallery";
import useCartStore from "../store/cartStore";
import toast from "react-hot-toast";

function ProductDetail() {
  const { id } = useParams();
  const { state } = useLocation();

  // Fetch product from state OR fallback to products array (if imported)
  const product = state?.product;
    const addToCart = useCartStore((state) => state.addToCart);

  if (!product) return <p className="text-center mt-10">Product not found!</p>;


  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* LEFT – Image Gallery */}
      <ImageGallery images={product.images} />

      {/* RIGHT – Product Info */}
      <div className="flex flex-col gap-4">

        {/* Brand & Name */}
        <p className="text-sm text-gray-500">{product.brand}</p>
        <h1 className="text-2xl font-semibold">{product.title}</h1>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-black">₹{product.price}</span>
          {product.originalPrice && (
            <span className="line-through text-gray-500">₹{product.originalPrice}</span>
          )}
          {product.discount && (
            <span className="text-green-600 font-semibold">{product.discount}% OFF</span>
          )}
        </div>

        {/* Stock & Delivery Info */}
        <div className="flex flex-col gap-1 text-sm text-gray-700">
          <p><span className="font-semibold">Deliver to:</span> 686665 Ernakulam</p>
          <p><span className="font-semibold">In Stock:</span> {product.inStock ? "Available" : "Out of Stock"}</p>
          <p><span className="font-semibold">Delivery by:</span> 29th Dec</p>
          <p><span className="font-semibold">Sold by:</span> BRUTON FOOTWEAR PRIVATE LIMITED</p>
        </div>

        {/* Add to Cart */}
        <button   onClick={() => {
         const result = addToCart(product)
          if (result === "added") {
          toast.success("Item added to cart");
        } else {
          toast("Quantity increased");
        }
        }
        }
             className="w-full bg-[#0c5273] text-white py-3 rounded-lg font-semibold hover:bg-[#09435f]">
          Add to Cart
        </button>

        {/* Highlights / Features */}
        {product.highlights && product.highlights.length > 0 && (
          <div>
            <h3 className="font-semibold mb-2">Features & Highlights</h3>
            <ul className="list-disc list-inside text-gray-700 text-sm">
              {product.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Description */}
        <div>
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-gray-700 text-sm">{product.description}</p>
        </div>

        {/* Specifications (Static example) */}
        <div>
          <h3 className="font-semibold mb-2">Product Specifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
            <div className="flex justify-between border-b py-1">
              <span className="font-medium">Product Type</span>
              <span>Smartphone</span>
            </div>
            <div className="flex justify-between border-b py-1">
              <span className="font-medium">Brand</span>
              <span>{product.brand}</span>
            </div>
            <div className="flex justify-between border-b py-1">
              <span className="font-medium">Category</span>
              <span>{product.category}</span>
            </div>
            <div className="flex justify-between border-b py-1">
              <span className="font-medium">Rating</span>
              <span>{product.rating} / 5</span>
            </div>
            <div className="flex justify-between border-b py-1">
              <span className="font-medium">Reviews</span>
              <span>{product.reviews}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;
