import ProductCard from "./ProductCard";
import React from 'react'

function ProductCarousel({title, products, onViewAll}) {
  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-base sm:text-lg font-semibold">{title}</h2>
        <button 
          onClick={onViewAll} 
          className="text-xs sm:text-sm text-[#0c5273] hover:underline"
        >
          View All
        </button>
      </div>

      {/* Horizontal scroll */}
      <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="shrink-0 w-[70%] sm:w-[45%] md:w-[30%] lg:w-1/5"
          >
            {/* Pass a prop to hide original price if your ProductCard supports it */}
            <ProductCard product={product} hideOriginalPrice={true} smallFont={true} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductCarousel
