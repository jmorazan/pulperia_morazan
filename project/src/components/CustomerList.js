import React, { useState } from 'react';
import CustomerCard from './CustomerCard';
import AddCustomerForm from './AddCustomerForm';
import EditCustomerModal from './EditCustomerModal';
import { saveCustomers } from '../utils/storage';

const CustomerList = ({ customers, onUpdateCustomer, onAddCustomer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [currentCustomers, setCurrentCustomers] = useState(customers);

  const handleDelete = (customerId) => {
    const updatedCustomers = currentCustomers.filter(customer => customer.id !== customerId);
    setCurrentCustomers(updatedCustomers);
    saveCustomers(updatedCustomers);
  };

  const handleSaveCustomer = (updatedCustomer) => {
    const updatedCustomers = currentCustomers.map(c => 
      c.id === updatedCustomer.id ? updatedCustomer : c
    );
    setCurrentCustomers(updatedCustomers);
    saveCustomers(updatedCustomers);
    setEditingCustomer(null);
  };

  const handleAddNewCustomer = (newCustomer) => {
    const updatedCustomers = [...currentCustomers, newCustomer];
    setCurrentCustomers(updatedCustomers);
    saveCustomers(updatedCustomers);
    setShowAddForm(false);
  };

  const filteredCustomers = currentCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      {editingCustomer && (
        <EditCustomerModal
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSave={handleSaveCustomer}
        />
      )}
      
      <div className="mb-6 flex justify-between items-center">
        <input
          type="text"
          placeholder="Buscar cliente..."
          className="w-full max-w-md p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="ml-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          {showAddForm ? 'Cancelar' : 'Agregar Cliente'}
        </button>
      </div>

      {showAddForm && (
        <AddCustomerForm 
          onAddCustomer={handleAddNewCustomer}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map(customer => (
          <CustomerCard
            key={customer.id}
            customer={customer}
            onEdit={setEditingCustomer}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default CustomerList;