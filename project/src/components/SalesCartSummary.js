import React, { useState } from 'react';

const SalesCartSummary = ({ 
  cart, 
  total, 
  paymentMethod, 
  onPaymentMethodChange,
  onCustomerChange,
  onCompleteSale,
  inventory,
  stockWarnings,
  creditError
}) => {
  const [customerName, setCustomerName] = useState('');

  const handleNameChange = (e) => {
    const name = e.target.value;
    setCustomerName(name);
    onCustomerChange(name);
  };

  const canCompleteSale = () => {
    if (cart.length === 0) return false;
    if (stockWarnings.length > 0) return false;
    if (paymentMethod === 'Crédito' && creditError) return false;
    return true;
  };

  return (
    <div className="p-4 border-t border-gray-200">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nombre del Cliente
        </label>
        <input
          type="text"
          value={customerName}
          onChange={handleNameChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Ingrese nombre del cliente"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Método de Pago
        </label>
        <select
          value={paymentMethod}
          onChange={(e) => onPaymentMethodChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="Efectivo">Efectivo</option>
          <option value="Tarjeta">Tarjeta</option>
          <option value="Transferencia">Transferencia</option>
          <option value="Crédito">Crédito</option>
        </select>
      </div>

      {stockWarnings.length > 0 && (
        <div className="mb-4 p-2 bg-yellow-100 text-yellow-800 rounded-md">
          {stockWarnings.map((warning, index) => (
            <p key={index}>{warning}</p>
          ))}
        </div>
      )}

      {creditError && (
        <div className="mb-4 p-2 bg-red-100 text-red-800 rounded-md">
          {creditError}
        </div>
      )}

      <div className="mb-4 flex justify-between items-center">
        <span className="font-medium">Total:</span>
        <span className="text-xl font-bold">C$ {total.toFixed(2)}</span>
      </div>

      <button
        onClick={onCompleteSale}
        disabled={!canCompleteSale()}
        className={`w-full py-2 text-white font-medium rounded-md ${
          canCompleteSale() ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        Finalizar Venta
      </button>
    </div>
  );
};

export default SalesCartSummary;