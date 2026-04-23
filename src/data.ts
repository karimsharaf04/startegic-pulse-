import { Category, Supplier, Item } from './types';

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Ready Mix Concrete', division: 'Materials', spend: 12500000, supplierCount: 4, projectCount: 15, projectPenetration: 0.85, topSupplierShare: 0.45, concentration: 0.65, quadrant: 'Strategic', recommendedPlay: 'Strategic Partnership', confidence: 0.98, status: 'Stable', buyerPower: 85, supplierPower: 75 },
  { id: 'c2', name: 'Rebar & Steel', division: 'Materials', spend: 8200000, supplierCount: 12, projectCount: 22, projectPenetration: 0.95, topSupplierShare: 0.20, concentration: 0.30, quadrant: 'Leverage', recommendedPlay: 'Volume Bundling', confidence: 0.95, status: 'Optimization', buyerPower: 90, supplierPower: 40 },
  { id: 'c3', name: 'Specialized Waterproofing', division: 'Specialty Works', spend: 1200000, supplierCount: 2, projectCount: 5, projectPenetration: 0.25, topSupplierShare: 0.80, concentration: 0.90, quadrant: 'Bottleneck', recommendedPlay: 'Risk Mitigation', confidence: 0.82, status: 'Critical', buyerPower: 30, supplierPower: 85 },
  { id: 'c4', name: 'General Hard Tools', division: 'Indirects', spend: 450000, supplierCount: 25, projectCount: 30, projectPenetration: 1.0, topSupplierShare: 0.05, concentration: 0.15, quadrant: 'Routine', recommendedPlay: 'Process Automation', confidence: 0.75, status: 'Stable', buyerPower: 60, supplierPower: 20 }
];

export const SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'Global Cement Corp', spend: 5400000, categories: ['Ready Mix Concrete'], projects: 12, projectSpread: 0.75, strategicExposure: 0.90, bottleneckExposure: 0, dependency: 'High' },
  { id: 's2', name: 'Alpha Steel Mills', spend: 4200000, categories: ['Rebar & Steel'], projects: 18, projectSpread: 0.90, strategicExposure: 0.60, bottleneckExposure: 0, dependency: 'Medium' },
  { id: 's3', name: 'NanoSeal Ltd', spend: 850000, categories: ['Specialized Waterproofing'], projects: 4, projectSpread: 0.20, strategicExposure: 0, bottleneckExposure: 0.95, dependency: 'Critical' }
];

export const ITEMS: Item[] = [
  { id: 'i1', code: 'CONC-RM-35MPA', description: '35MPa Ready Mix Concrete - OPC', category: 'Ready Mix Concrete', spend: 4200000, projects: 10, suppliers: 3, unitPrice: 85, isBroadUse: true },
  { id: 'i2', code: 'ST-REBAR-12MM', description: 'Deformed Steel Bar 12mm High Tensile', category: 'Rebar & Steel', spend: 2800000, projects: 22, suppliers: 8, unitPrice: 720, isBroadUse: true },
  { id: 'i3', code: 'WP-CHEM-A22', description: 'Crystalline Waterproofing Admixture', category: 'Specialized Waterproofing', spend: 450000, projects: 3, suppliers: 1, unitPrice: 15, isBroadUse: false }
];

export const QUALITY_STATS = {
  mappedSpendCoverage: 0.942,
  mappedItemCoverage: 0.88,
  unmatchedItemsCount: 124,
  lowConfidenceCount: 32,
  lastRefresh: '2024-03-23 11:40'
};
