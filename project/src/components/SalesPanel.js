import React, { useState, useEffect } from 'react';
import SalesProductItem from './SalesProductItem';
import SalesCartItem from './SalesCartItem';
import SalesCartSummary from './SalesCartSummary';

const SalesPanel = ({ 
  products,
  customers,
  onUpdateInventory,
  onAddReport,
  onUpdateCustomer
}) => {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [customerName, setCustomerName] = useState('');
  const [customer, setCustomer] = useState(null);
  const [stockWarnings, setStockWarnings] = useState([]);
  const [creditError, setCreditError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    validateStock();
    validateCredit();
  }, [cart, customer, paymentMethod]);

  const validateStock = () => {
    const warnings = [];
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (product && item.quantity > product.stock) {
        warnings.push(`Stock insuficiente: ${item.name} (Max: ${product.stock})`);
      }
    });
    setStockWarnings(warnings);
  };

  const validateCredit = () => {
    if (paymentMethod === 'Crédito') {
      const foundCustomer = customers.find(
        c => c.name.toLowerCase() === customerName.toLowerCase()
      );
      setCustomer(foundCustomer || null);
      
      if (foundCustomer) {
        const totalCart = cart.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0);
        if (foundCustomer.currentBalance + totalCart > foundCustomer.creditLimit) {
          setCreditError(`Límite de crédito excedido. Disponible: C$ ${(foundCustomer.creditLimit - foundCustomer.currentBalance).toFixed(2)}`);
        } else {
          setCreditError('');
        }
      } else {
        setCreditError('Cliente no encontrado');
      }
    } else {
      setCreditError('');
    }
  };

  const handleCompleteSale = () => {
    const now = new Date();
    const saleDate = now.toISOString().split('T')[0];
    const saleTime = now.toTimeString().split(' ')[0];
    const total = cart.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0);

    // Actualizar inventario
    const updatedProducts = products.map(product => {
      const cartItem = cart.find(item => item.id === product.id);
      if (cartItem) {
        return {
          ...product,
          stock: product.stock - cartItem.quantity
        };
      }
      return product;
    });
    onUpdateInventory(updatedProducts);

    // Actualizar cliente si es crédito
    if (paymentMethod === 'Crédito' && customer) {
      const updatedCustomer = {
        ...customer,
        currentBalance: customer.currentBalance + total
      };
      onUpdateCustomer(updatedCustomer);
    }

    // Crear reporte
    const newReport = {
      id: Date.now(),
      date: saleDate,
      time: saleTime,
      customer: customerName,
      paymentMethod,
      total,
      products: cart.map(item => ({
        ...item,
        costPrice: products.find(p => p.id === item.id).costPrice
      }))
    };
    onAddReport(newReport);

    // Resetear carrito
    setCart([]);
    setCustomerName('');
    setCustomer(null);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.barcode.includes(searchTerm)
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-gray-200">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'products' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('products')}
        >
          Productos
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'cart' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('cart')}
        >
          Carrito ({cart.length})
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'products' ? (
          <>
            <div className="p-4">
              <input
                type="text"
                placeholder="Buscar producto por nombre o código..."
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="divide-y divide-gray-100">
              {filteredProducts.map(product => (
                <SalesProductItem
                  key={product.id}
                  product={product}
                  onAddToCart={(product) => {
                    setCart(prev => {
                      const existing = prev.find(item => item.id === product.id);
                      if (existing) {
                        return prev.map(item => 
                          item.id === product.id 
                            ? {...item, quantity: item.quantity + 1} 
                            : item
                        );
                      }
                      return [...prev, {...product, quantity: 1}];
                    });
                  }}
                />
              ))}
            </div>
          </>
        ) : (
          <div>
            {cart.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                El carrito está vacío
              </div>
            ) : (
              <div>
                {cart.map(item => (
                  <SalesCartItem
                    key={item.id}
                    item={item}
                    onRemove={(id) => setCart(prev => prev.filter(item => item.id !== id))}
                    onUpdateQuantity={(id, quantity) => {
                      setCart(prev => prev.map(item => 
                        item.id === id ? {...item, quantity} : item
                      ));
                    }}
                    maxQuantity={products.find(p => p.id === item.id)?.stock || 0}
                  />
                ))}
                <SalesCartSummary
                  cart={cart}
                  total={cart.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0)}
                  paymentMethod={paymentMethod}
                  onPaymentMethodChange={setPaymentMethod}
                  customerName={customerName}
                  onCustomerChange={setCustomerName}
                  onCompleteSale={handleCompleteSale}
                  stockWarnings={stockWarnings}
                  creditError={creditError}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesPanel;