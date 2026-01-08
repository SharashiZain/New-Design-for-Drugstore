export interface Product {
  id: string;
  name: string;
  genericName: string;
  dosage: string;
  category: 'Antibiotics' | 'Pain Relief' | 'Vitamins' | 'First Aid' | 'Chronic Care' | 'Allergy';
  price: number;
  stock: number;
  expiryDate: string;
  requiresPrescription: boolean;
  sku: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  POS = 'POS',
  INVENTORY = 'INVENTORY',
  AI_CONSULT = 'AI_CONSULT'
}

export interface SaleRecord {
  id: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
  paymentMethod: string;
}