import React from 'react';

const CustomerCard = ({ customer, onEdit, onDelete }) => {
  const creditAvailable = customer.creditLimit - customer.currentBalance;
  const creditPercentage = (customer.currentBalance / customer.creditLimit) * 100;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-800">{customer.name}</h3>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            customer.currentBalance > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
          }`}>
            {customer.currentBalance > 0 ? 'Crédito usado' : 'Crédito disponible'}
          </span>
        </div>
        <div className="mt-2">
          <p className="text-sm text-gray-500">{customer.email}</p>
          <p className="text-sm text-gray-500">{customer.phone}</p>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Límite: C$ {customer.creditLimit.toFixed(2)}</span>
            <span>Disponible: C$ {creditAvailable.toFixed(2)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${Math.min(creditPercentage, 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div className="mt-4 flex space-x-2">
          <button 
            onClick={() => onEdit(customer)}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Editar
          </button>
          <button 
            onClick={() => onDelete(customer.id)}
            className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCard;