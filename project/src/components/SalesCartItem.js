import React from 'react';

const SalesCartItem = ({ item, onRemove, onUpdateQuantity, maxQuantity }) => {
  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value) || 1;
    onUpdateQuantity(item.id, Math.min(newQuantity, maxQuantity));
  };

  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-100">
      <div className="flex-1">
        <h4 className="font-medium text-gray-800">{item.name}</h4>
        <p className="text-sm text-gray-500">C$ {item.salePrice.toFixed(2)} c/u</p>
      </div>
      <div className="flex items-center space-x-3">
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <input
            type="number"
            min="1"
            max={maxQuantity}
            value={item.quantity}
            onChange={handleQuantityChange}
            className="w-12 px-1 py-1 text-center border-0 focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
            disabled={item.quantity >= maxQuantity}
          >
            +
          </button>
        </div>
        <span className="font-medium w-20 text-right">
          C$ {(item.salePrice * item.quantity).toFixed(2)}
        </span>
        <button
          onClick={() => onRemove(item.id)}
          className="p-1 text-red-500 hover:text-red-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SalesCartItem;