import React, { useState } from 'react';
import reports from '../mock/reports';
import CashCountModal from './CashCountModal';

const ReportsList = () => {
  const [showCashCount, setShowCashCount] = useState(false);
  const [dailyReports, setDailyReports] = useState(reports);

  const handleSaveCashCount = (report) => {
    const newReport = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      cashCount: report
    };
    setDailyReports([...dailyReports, newReport]);
  };

  return (
    <div className="p-4">
      {showCashCount && (
        <CashCountModal
          onClose={() => setShowCashCount(false)}
          onSave={handleSaveCashCount}
          initialAmount={500}
        />
      )}
      
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Reportes Diarios</h2>
        <button
          onClick={() => setShowCashCount(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          Realizar Arqueo
        </button>
      </div>

      <div className="space-y-4">
        {dailyReports.map(report => (
          <div key={report.id} className="bg-white rounded-lg shadow-md p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">Fecha: {report.date}</h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                C$ {report.totalSales.toFixed(2)}
              </span>
            </div>
            
            {report.cashCount && (
              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                <h4 className="font-medium mb-2">Arqueo de Caja</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-sm text-gray-600">Inicio:</p>
                    <p>C$ {report.cashCount.start.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Final:</p>
                    <p>C$ {report.cashCount.end.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Diferencia:</p>
                    <p className={report.cashCount.difference === 0 ? 'text-green-600' : 'text-red-600'}>
                      C$ {Math.abs(report.cashCount.difference).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsList;