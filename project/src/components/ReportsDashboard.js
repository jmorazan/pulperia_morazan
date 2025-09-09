import React, { useState } from 'react';
import ChartComponent from './ChartComponent';
import productsData from '../mock/products'; // Usar datos de productos directamente para inventario
import customersData from '../mock/customers'; // Usar datos de clientes directamente para ventas por cliente

const ReportsDashboard = ({ reports }) => {
  const [dateRange, setDateRange] = useState({
    start: '2023-01-01', // Rango de fechas más amplio para datos de ejemplo
    end: new Date().toISOString().split('T')[0]
  });
  const [activeTab, setActiveTab] = useState('sales');

  // Filtrar reportes por rango de fechas
  const filteredReports = reports.filter(r => 
    r.date >= dateRange.start && r.date <= dateRange.end
  );

  // Procesar datos para gráficos de ventas y ganancias
  const dailySalesData = filteredReports.map(report => ({
    label: report.date,
    value: report.total
  }));

  const profitData = filteredReports.map(report => {
    const dailyProfit = report.products.reduce((sum, p) => {
      const productCost = productsData.find(prod => prod.id === p.id)?.costPrice || 0;
      return sum + (p.salePrice - productCost) * p.quantity;
    }, 0);
    return {
      label: report.date,
      value: dailyProfit
    };
  });

  // Datos para gráfico de inventario
  const inventoryData = productsData
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 5)
    .map(product => ({
      label: product.name,
      value: product.stock
    }));

  // Datos para gráfico de ventas por cliente
  const customerSalesData = customersData
    .map(customer => {
      const customerTotalSales = filteredReports
        .filter(r => r.customer === customer.name)
        .reduce((sum, r) => sum + r.total, 0);
      return {
        label: customer.name,
        value: customerTotalSales
      };
    })
    .filter(c => c.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <div className="p-4">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Dashboard de Reportes</h2>
        <div className="flex space-x-2">
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
            className="p-2 border rounded-md"
          />
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
            className="p-2 border rounded-md"
          />
        </div>
      </div>

      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'sales' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('sales')}
        >
          Ventas
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'inventory' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('inventory')}
        >
          Inventario
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'customers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('customers')}
        >
          Clientes
        </button>
      </div>

      {activeTab === 'sales' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartComponent 
            data={dailySalesData} 
            title="Ventas Diarias (C$)" 
            type="bar" 
          />
          <ChartComponent 
            data={profitData} 
            title="Ganancias Diarias (C$)" 
            type="bar" 
          />
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartComponent 
            data={inventoryData} 
            title="Top 5 Productos en Inventario" 
            type="bar" 
          />
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartComponent 
            data={customerSalesData} 
            title="Top 5 Clientes por Ventas (C$)" 
            type="bar" 
          />
        </div>
      )}
    </div>
  );
};

export default ReportsDashboard;