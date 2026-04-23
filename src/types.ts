export type Quadrant = 'Strategic' | 'Leverage' | 'Bottleneck' | 'Routine';

export interface Category {
  id: string;
  name: string;
  division: string;
  spend: number;
  supplierCount: number;
  projectCount: number;
  projectPenetration: number;
  topSupplierShare: number;
  concentration: number;
  quadrant: Quadrant;
  recommendedPlay: string;
  confidence: number;
  status: 'Critical' | 'Stable' | 'Optimization';
  buyerPower: number; // 0-100 for bubble chart
  supplierPower: number; // 0-100 for bubble chart
}

export interface Supplier {
  id: string;
  name: string;
  spend: number;
  categories: string[];
  projects: number;
  projectSpread: number;
  strategicExposure: number;
  bottleneckExposure: number;
  dependency: string;
}

export interface Item {
  id: string;
  code: string;
  description: string;
  category: string;
  spend: number;
  projects: number;
  suppliers: number;
  unitPrice: number;
  isBroadUse: boolean;
}

export interface KPI {
  label: string;
  value: string;
  change?: string;
  type: 'neutral' | 'positive' | 'negative';
}
