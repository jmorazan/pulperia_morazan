import React from 'react';

const ChartComponent = ({ data, title, type = 'bar' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 text-center text-gray-500">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <p>No hay datos para mostrar este gráfico.</p>
      </div>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="flex items-end h-60 border-b border-l border-gray-300">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center mx-1">
            <div
              className={`w-full ${type === 'bar' ? 'bg-blue-500' : 'bg-green-500'} rounded-t-md`}
              style={{ height: `${(item.value / maxValue) * 90}%` }} /* 90% para dejar espacio arriba */
            ></div>
            <span className="text-xs mt-1 text-center">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        {data.map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="w-3 h-3 rounded-full mr-1" style={{ 
              backgroundColor: type === 'bar' ? '#3B82F6' : '#10B981' 
            }}></span>
            <span>{item.label}: {item.value.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartComponent;