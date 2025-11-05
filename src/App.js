import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import './App.css';

const productsData = [
  { id: 1, name: 'Hand bag', price: 2500, category: 'Category A', rating: 4.5, image: 'https://cdn.shopify.com/s/files/1/0609/1004/3293/files/UAU-02_839406ae-b71f-4f5c-93ff-aeb48d1c8c71.webp?v=1683028372'},
  { id: 2, name: 'Dress', price: 5000, category: 'Category B', rating: 4.0, image: 'https://th.bing.com/th/id/OIP.yfoDA9QYvCVAk2Uao_QWgAHaMV?w=193&h=322&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
  { id: 3, name: 'Slipper', price: 1500, category: 'Category A', rating: 3.8, image: 'https://5.imimg.com/data5/XC/VQ/MY-1411248/high-heel-slipper-500x500.jpg' },
  { id: 4, name: 'Perfume', price: 800, category: 'Category C', rating: 5.0, image: 'https://tse1.mm.bing.net/th/id/OIP.HEqlDJcJSC-QDodpJ8Ng6AHaF7?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 5, name: 'Lipstick', price: 550, category: 'Category B', rating: 4.2, image: 'https://imgix.bustle.com/uploads/image/2019/2/20/8652d27b-4515-43b7-ad39-61616008d6c4-50262137_1973401759629103_4424300259580251372_n.jpg?w=1080&h=600&fit=crop&crop=faces&auto=format&q=70' },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOption, setSortOption] = useState('');

  // Filter + Search
  let filteredProducts = productsData.filter(product => {
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (category === 'All' || product.category === category)
    );
  });

  // Sorting
  if (sortOption === 'priceLowHigh') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'priceHighLow') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1 className="title"> Product Listing Page</h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Filters */}
        <div className="filters">
          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Category A">Category A</option>
            <option value="Category B">Category B</option>
            <option value="Category C">Category C</option>
          </select>

          <select onChange={(e) => setSortOption(e.target.value)}>
            <option value="">Sort by</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Product List */}
        <ProductList products={filteredProducts} />
      </div>
    </div>
  );
}

export default App;
