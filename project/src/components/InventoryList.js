import React, { useState } from 'react';
import InventoryProductCard from './InventoryProductCard';
import AddProductForm from './AddProductForm';
import EditProductModal from './EditProductModal';
import { saveProducts } from '../utils/storage';

const InventoryList = ({ inventory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentInventory, setCurrentInventory] = useState(inventory);

  const handleDelete = (productId) => {
    const updatedInventory = currentInventory.filter(product => product.id !== productId);
    setCurrentInventory(updatedInventory);
    saveProducts(updatedInventory);
  };

  const handleSaveProduct = (updatedProduct) => {
    const updatedInventory = currentInventory.map(p => 
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setCurrentInventory(updatedInventory);
    saveProducts(updatedInventory);
    setEditingProduct(null);
  };

  const handleAddProduct = (newProduct) => {
    const updatedInventory = [...currentInventory, newProduct];
    setCurrentInventory(updatedInventory);
    saveProducts(updatedInventory);
    setShowAddForm(false);
  };

  const filteredProducts = currentInventory.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveProduct}
        />
      )}
      
      <div className="mb-6 flex justify-between items-center">
        <input
          type="text"
          placeholder="Buscar producto..."
          className="w-full max-w-md p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="ml-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          {showAddForm ? 'Cancelar' : 'Agregar Producto'}
        </button>
      </div>

      {showAddForm && <AddProductForm onAddProduct={handleAddProduct} />}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map(product => (
          <InventoryProductCard
            key={product.id}
            product={product}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default InventoryList;