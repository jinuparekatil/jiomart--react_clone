
function ProductList({products}) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">
        Best Selling Smartphones
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;