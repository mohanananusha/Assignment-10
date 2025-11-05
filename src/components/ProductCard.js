import React from 'react';
import './ProductCard.css';

function ProductCard({ product }) {
  const handleAddToCart = () => {
    console.log(`${product.name} added to cart`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p> Rs {product.price}</p>
      <p>📦 {product.category}</p>
      <p>⭐ {product.rating}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
