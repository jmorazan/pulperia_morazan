import React from 'react';

const InventoryProductCard = ({ product, onEdit, onDelete }) => {
  const profit = product.salePrice - product.costPrice;
  const profitPercentage = (profit / product.costPrice) * 100;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
            {product.category}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div>
            <p className="text-sm text-gray-500">Costo</p>
            <p className="font-medium">C$ {product.costPrice.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Venta</p>
            <p className="font-medium">C$ {product.salePrice.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Ganancia</p>
            <p className={`font-medium ${profit > 0 ? 'text-green-500' : 'text-red-500'}`}>
              C$ {profit.toFixed(2)} ({profitPercentage.toFixed(1)}%)
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Stock</p>
            <p className={`font-medium ${product.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>
              {product.stock} unidades
            </p>
          </div>
        </div>
        <div className="mt-4 flex space-x-2">
          <button 
            onClick={() => onEdit(product)}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Editar
          </button>
          <button 
            onClick={() => onDelete(product.id)}
            className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryProductCard;