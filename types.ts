
export type Gender = 'Gents' | 'Ladies';
export type Status = 'Processing' | 'Delivered';
export type PaymentStatus = 'Pending' | 'Half Payment' | 'Complete Payment';
export type ProductionUnit = 'Hafiz Sahib' | 'Rana Plaza' | 'MNR Production';

export interface Sketch {
  id: string;
  orderNumber: string;
  importDate: string;
  importTime: string;
  exportDate: string;
  exportTime: string;
  gender: Gender;
  status: Status;
  designer: string;
  paymentStatus: PaymentStatus;
  productionUnit: ProductionUnit;
  createdAt: number;
}

export type ViewMode = 
  | 'TOTAL' 
  | 'PROCESSING' 
  | 'DELIVERED' 
  | 'PAYMENT_PENDING' 
  | 'PAYMENT_HALF' 
  | 'PAYMENT_COMPLETE'
  | 'PROD_HAFIZ'
  | 'PROD_RANA'
  | 'PROD_MNR'
  | 'DESIGNER';
