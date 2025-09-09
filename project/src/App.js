import React, { useState, useEffect } from 'react';
import NavigationTabs from './components/NavigationTabs';
import SalesPanel from './components/SalesPanel';
import InventoryList from './components/InventoryList';
import CustomerList from './components/CustomerList';
import ReportsDashboard from './components/ReportsDashboard';
import LoginScreen from './components/LoginScreen';
import SupplierManagement from './components/SupplierManagement';
import DamagedProducts from './components/DamagedProducts';
import { getCustomers, saveCustomers, getProducts, saveProducts, getReports, saveReports } from './utils/storage';
import customersData from './mock/customers';
import productsData from './mock/products';
import reportsData from './mock/reports';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('sales');
  const [inventory, setInventory] = useState(getProducts());
  const [customerList, setCustomerList] = useState(getCustomers());
  const [dailyReports, setDailyReports] = useState(getReports());

  useEffect(() => {
    // Inicializar datos si no existen en localStorage
    if (!getCustomers().length) {
      saveCustomers(customersData);
      setCustomerList(customersData);
    }
    if (!getProducts().length) {
      saveProducts(productsData);
      setInventory(productsData);
    }
    if (!getReports().length) {
      saveReports(reportsData);
      setDailyReports(reportsData);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleUpdateInventory = (updatedProducts) => {
    setInventory(updatedProducts);
    saveProducts(updatedProducts);
  };

  const handleUpdateCustomer = (updatedCustomer) => {
    const updatedCustomers = customerList.map(c => 
      c.id === updatedCustomer.id ? updatedCustomer : c
    );
    setCustomerList(updatedCustomers);
    saveCustomers(updatedCustomers);
  };

  const handleAddCustomer = (newCustomer) => {
    const updatedCustomers = [...customerList, newCustomer];
    setCustomerList(updatedCustomers);
    saveCustomers(updatedCustomers);
  };

  const handleAddReport = (newReport) => {
    const updatedReports = [...dailyReports, newReport];
    setDailyReports(updatedReports);
    saveReports(updatedReports);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto bg-white shadow-sm min-h-screen">
        <header className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">SuperMarket Pro</h1>
        </header>
        
        <NavigationTabs activeTab={activeTab} onChange={setActiveTab} />
        
        <main className="p-4">
          {activeTab === 'sales' && (
            <SalesPanel 
              products={inventory}
              customers={customerList}
              onUpdateInventory={handleUpdateInventory}
              onAddReport={handleAddReport}
              onUpdateCustomer={handleUpdateCustomer}
            />
          )}
          {activeTab === 'inventory' && <InventoryList inventory={inventory} />}
          {activeTab === 'customers' && (
            <CustomerList 
              customers={customerList} 
              onUpdateCustomer={handleUpdateCustomer}
              onAddCustomer={handleAddCustomer}
            />
          )}
          {activeTab === 'reports' && <ReportsDashboard reports={dailyReports} />}
          {activeTab === 'suppliers' && <SupplierManagement />}
          {activeTab === 'damaged' && <DamagedProducts />}
        </main>
      </div>
    </div>
  );
};

export default App;