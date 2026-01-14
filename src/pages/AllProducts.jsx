import React from 'react'
import ProductCard from '../components/ProductCard'
import products from '../utils/products'

function AllProducts() {
  return (
    <div className='max-w-7xl mx-auto p-4'>
        <h1 className="text-xl font-semibold mb-4">All Products</h1>
        <div className='grid grid-cols-2 md:grid-cols-4'>
            {products.map((product)=>(
                 <ProductCard key={product.id} product={product}/>
            ))}
           </div>
        </div>

  )
}

export default AllProducts