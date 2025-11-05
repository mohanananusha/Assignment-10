import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products }) {
  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((item) => <ProductCard key={item.id} product={item} />)
      ) : (
        <p className="no-results">No products found.</p>
      )}
    </div>
  );
}

export default ProductList;
