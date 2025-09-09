import React from 'react';

const NavigationTabs = ({ activeTab, onChange }) => {
  return (
    <div className="flex border-b border-gray-200">
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'sales' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('sales')}
      >
        Punto de Venta
      </button>
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'inventory' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('inventory')}
      >
        Inventario
      </button>
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'customers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('customers')}
      >
        Clientes
      </button>
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'reports' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('reports')}
      >
        Reportes
      </button>
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'suppliers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('suppliers')}
      >
        Proveedores
      </button>
      <button
        className={`px-4 py-3 font-medium ${activeTab === 'damaged' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        onClick={() => onChange('damaged')}
      >
        Dañados/Devoluciones
      </button>
    </div>
  );
};

export default NavigationTabs;