import React, { useState } from 'react';

const CashCountModal = ({ onClose, onSave, initialAmount }) => {
  const [cashCount, setCashCount] = useState({
    start: initialAmount,
    end: '',
    bills: {
      '1000': 0,
      '500': 0,
      '200': 0,
      '100': 0,
      '50': 0,
      '20': 0,
      '10': 0,
      '5': 0,
      '1': 0,
      '0.50': 0,
      '0.25': 0
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCashCount(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleBillChange = (denomination, value) => {
    setCashCount(prev => ({
      ...prev,
      bills: {
        ...prev.bills,
        [denomination]: parseInt(value) || 0
      }
    }));
  };

  const calculateTotal = () => {
    const { bills } = cashCount;
    return Object.entries(bills).reduce((total, [denomination, count]) => {
      return total + (parseFloat(denomination) * count);
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalCalculated = calculateTotal();
    const report = {
      endAmount: totalCalculated,
      expected: cashCount.end,
      difference: cashCount.end - totalCalculated,
      bills: cashCount.bills
    };
    onSave(report);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl">
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">Arqueo de Caja</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Cantidad Inicial: C$ {cashCount.start.toFixed(2)}</h4>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad Final (C$)</label>
                  <input
                    type="number"
                    name="end"
                    value={cashCount.end}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Conteo de Billetes/Monedas</h4>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(cashCount.bills).map(([denomination]) => (
                    <div key={denomination} className="mb-2">
                      <label className="block text-sm text-gray-700 mb-1">C$ {denomination}</label>
                      <input
                        type="number"
                        value={cashCount.bills[denomination]}
                        onChange={(e) => handleBillChange(denomination, e.target.value)}
                        min="0"
                        className="w-full p-1 border border-gray-300 rounded-md"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 font-medium">
                  Total Calculado: C$ {calculateTotal().toFixed(2)}
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Guardar Arqueo
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CashCountModal;