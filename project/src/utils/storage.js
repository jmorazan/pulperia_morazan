const STORAGE_KEYS = {
  CUSTOMERS: 'supermarket_customers',
  PRODUCTS: 'supermarket_products',
  REPORTS: 'supermarket_reports'
};

export const getFromStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const clearStorage = (key) => {
  localStorage.removeItem(key);
};

export const getCustomers = () => getFromStorage(STORAGE_KEYS.CUSTOMERS) || [];
export const saveCustomers = (customers) => saveToStorage(STORAGE_KEYS.CUSTOMERS, customers);

export const getProducts = () => getFromStorage(STORAGE_KEYS.PRODUCTS) || [];
export const saveProducts = (products) => saveToStorage(STORAGE_KEYS.PRODUCTS, products);

export const getReports = () => getFromStorage(STORAGE_KEYS.REPORTS) || [];
export const saveReports = (reports) => saveToStorage(STORAGE_KEYS.REPORTS, reports);