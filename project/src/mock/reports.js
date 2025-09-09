const reports = [
  {
    id: 1,
    date: '2023-05-15',
    time: '14:30:45',
    totalSales: 1250.75,
    profit: 320.50,
    transactions: [
      {
        id: 101,
        customer: "Juan Pérez", 
        products: [
          { id: 1, name: "Leche Entera", quantity: 2, price: 32.00, cost: 25.50 },
          { id: 2, name: "Pan Integral", quantity: 3, price: 15.00, cost: 12.00 }
        ],
        total: 109.00,
        paymentMethod: "Efectivo",
        profit: 17.50
      }
    ],
    inventoryChanges: [
      { productId: 1, change: -2, newStock: 48 },
      { productId: 2, change: -3, newStock: 27 }
    ]
  }
];

export default reports;