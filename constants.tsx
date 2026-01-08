import React from 'react';
import { Product } from './types';
import { 
  Pill, 
  Stethoscope, 
  Activity, 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Bot, 
  LogOut,
  AlertCircle,
  CheckCircle,
  Thermometer,
  Syringe,
  User,
  FileText,
  ClipboardList,
  Cross
} from 'lucide-react';

export const MOCK_INVENTORY: Product[] = [
  {
    id: '1',
    name: 'Panadol Extra',
    genericName: 'Paracetamol + Caffeine',
    dosage: '500mg/65mg',
    category: 'Pain Relief',
    price: 12.50,
    stock: 150,
    expiryDate: '2025-12-01',
    requiresPrescription: false,
    sku: 'PANA-500-EXT'
  },
  {
    id: '2',
    name: 'Amoxil',
    genericName: 'Amoxicillin',
    dosage: '500mg',
    category: 'Antibiotics',
    price: 240.00,
    stock: 45,
    expiryDate: '2024-08-15',
    requiresPrescription: true,
    sku: 'AMOX-500-CAP'
  },
  {
    id: '3',
    name: 'Lipitor',
    genericName: 'Atorvastatin',
    dosage: '20mg',
    category: 'Chronic Care',
    price: 45.00,
    stock: 200,
    expiryDate: '2026-01-20',
    requiresPrescription: true,
    sku: 'LIP-20-TAB'
  },
  {
    id: '4',
    name: 'Zyrtec',
    genericName: 'Cetirizine',
    dosage: '10mg',
    category: 'Allergy',
    price: 35.00,
    stock: 80,
    expiryDate: '2025-05-10',
    requiresPrescription: false,
    sku: 'ZYR-10-TAB'
  },
  {
    id: '5',
    name: 'Ascorbic Acid',
    genericName: 'Vitamin C',
    dosage: '500mg',
    category: 'Vitamins',
    price: 5.00,
    stock: 500,
    expiryDate: '2026-11-30',
    requiresPrescription: false,
    sku: 'VITC-500-GEN'
  },
  {
    id: '6',
    name: 'Metformin HCl',
    genericName: 'Metformin',
    dosage: '500mg',
    category: 'Chronic Care',
    price: 8.00,
    stock: 120,
    expiryDate: '2024-12-01',
    requiresPrescription: true,
    sku: 'MET-500-DIA'
  },
  {
    id: '7',
    name: 'Band-Aid Pack',
    genericName: 'Adhesive Bandage',
    dosage: 'Assorted',
    category: 'First Aid',
    price: 150.00,
    stock: 30,
    expiryDate: '2028-01-01',
    requiresPrescription: false,
    sku: 'BAND-ASSORT'
  },
  {
    id: '8',
    name: 'Ventolin Inhaler',
    genericName: 'Salbutamol',
    dosage: '100mcg',
    category: 'Chronic Care',
    price: 350.00,
    stock: 15,
    expiryDate: '2024-10-01',
    requiresPrescription: true,
    sku: 'VENT-INH-100'
  }
];

export const ICONS = {
  Pill, 
  Stethoscope, 
  Activity, 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Bot, 
  LogOut,
  AlertCircle,
  CheckCircle,
  Thermometer,
  Syringe,
  User,
  FileText,
  ClipboardList,
  Cross
};