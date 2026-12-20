export type ProductCategory = 
  | 'Semua'
  | 'Bibit Buah Unggul'
  | 'Bibit Penghijauan dan Peneduh'
  | 'Bibit Kayu dan Kehutanan';

export interface Product {
  id: string;
  productName: string;
  botanicalName?: string;
  category: Exclude<ProductCategory, 'Semua'>;
  image: string;
  altText: string;
  shortDescription: string;
  description: string;
  characteristics: string[];
  uses: string[];
  targetCustomers: string[];
  availability: string;
  price: string;
  contactMessage: string;
}

export interface DocumentationItem {
  id: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export interface CompanyValue {
  title: string;
  description: string;
  iconName: string;
}
