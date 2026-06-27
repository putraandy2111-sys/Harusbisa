export const SESSION_KEY = 'harvestmoon-session';
export const PRODUCTS_KEY = 'harvestmoon-products';
export const TRANSACTIONS_KEY = 'harvestmoon-transactions';

export const DEMO_USER = {
  email: 'admin@harvestmoon.com',
  password: 'harvestmoon123',
  name: 'Owner HarvestMoon',
};

export const DEFAULT_PRODUCTS = [
  {
    id: 'product-beras-5kg',
    name: 'Beras 5kg',
    price: 65000,
    stock: 12,
    barcode: '1234567890123',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'product-minyak-2l',
    name: 'Minyak Goreng 2L',
    price: 32000,
    stock: 24,
    barcode: '9876543210987',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'product-gula-1kg',
    name: 'Gula Pasir 1kg',
    price: 15500,
    stock: 16,
    barcode: '1112223334445',
    createdAt: new Date().toISOString(),
  },
];
