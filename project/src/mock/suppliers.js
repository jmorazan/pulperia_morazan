const suppliers = [
  {
    id: 1,
    name: "Distribuidora Lácteos S.A.",
    ruc: "J0310000000001",
    contact: "Carlos López",
    phone: "8888-8888",
    productsSupplied: [1, 3],
    invoices: [
      {
        id: "F001-001",
        date: "2023-05-10",
        items: [
          { productId: 1, name: "Leche Entera", quantity: 100, price: 25.00 },
          { productId: 3, name: "Manzanas", quantity: 50, price: 18.00 }
        ],
        total: 3400.00
      }
    ]
  },
  {
    id: 2,
    name: "Panificadora Nacional",
    ruc: "J0310000000002",
    contact: "María Rodríguez",
    phone: "8888-9999",
    productsSupplied: [2],
    invoices: [
      {
        id: "F002-001",
        date: "2023-05-12",
        items: [
          { productId: 2, name: "Pan Integral", quantity: 200, price: 11.50 }
        ],
        total: 2300.00
      }
    ]
  }
];

export default suppliers;