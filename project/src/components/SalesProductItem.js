import React from 'react';

const SalesProductItem = ({ product, onAddToCart }) => {
  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div>
        <h4 className="font-medium text-gray-800">{product.name}</h4>
        <p className="text-sm text-gray-500">{product.category}</p>
      </div>
      <div className="flex items-center space-x-4">
        <span className="font-medium">C$ {product.salePrice.toFixed(2)}</span>
        <button
          onClick={() => onAddToCart(product)}
          className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Agregar
        </button>
      </div>
    </div>
  );
};

export default SalesProductItem;