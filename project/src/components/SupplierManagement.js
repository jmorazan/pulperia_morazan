import React, { useState } from 'react';
import suppliersData from '../mock/suppliers';
import productsData from '../mock/products';

const SupplierManagement = () => {
  const [activeTab, setActiveTab] = useState('suppliers');
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  return (
    <div className="p-4">
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'suppliers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('suppliers')}
        >
          Proveedores
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'invoices' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('invoices')}
        >
          Facturas de Compra
        </button>
      </div>

      {activeTab === 'suppliers' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suppliersData.map(supplier => (
            <div 
              key={supplier.id} 
              className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedSupplier(supplier)}
            >
              <h3 className="font-medium">{supplier.name}</h3>
              <p className="text-sm text-gray-600">{supplier.contact}</p>
              <p className="text-sm text-gray-600">{supplier.phone}</p>
            </div>
          ))}
        </div>
      )}

      {selectedSupplier && (
        <div className="mt-6 bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold mb-4">{selectedSupplier.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Información</h4>
              <p>Contacto: {selectedSupplier.contact}</p>
              <p>Teléfono: {selectedSupplier.phone}</p>
              <p>RUC: {selectedSupplier.ruc}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Productos Suministrados</h4>
              <ul className="list-disc pl-5">
                {selectedSupplier.productsSupplied.map(productId => {
                  const product = productsData.find(p => p.id === productId);
                  return product ? (
                    <li key={productId}>{product.name}</li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>
          <button 
            onClick={() => setSelectedSupplier(null)}
            className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
          >
            Volver a Proveedores
          </button>
        </div>
      )}

      {activeTab === 'invoices' && (
        <div className="space-y-6">
          {suppliersData.map(supplier => (
            <div key={supplier.id} className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-lg font-semibold mb-4">Facturas de {supplier.name}</h3>
              {supplier.invoices.length === 0 ? (
                <p className="text-gray-500">No hay facturas registradas para este proveedor.</p>
              ) : (
                <div className="space-y-4">
                  {supplier.invoices.map(invoice => (
                    <div key={invoice.id} className="border border-gray-200 rounded-md p-3">
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-medium">Factura #: {invoice.id}</p>
                        <p className="text-sm text-gray-600">Fecha: {invoice.date}</p>
                      </div>
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cantidad</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Unit.</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {invoice.items.map((item, idx) => (
                            <tr key={idx}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">C$ {item.price.toFixed(2)}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">C$ {(item.quantity * item.price).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="text-right mt-2 font-bold">
                        Total Factura: C$ {invoice.total.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SupplierManagement;