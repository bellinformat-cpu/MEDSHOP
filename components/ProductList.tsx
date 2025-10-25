import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  title: string;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart, title }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-8">{title}</h2>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-lg text-gray-600">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;