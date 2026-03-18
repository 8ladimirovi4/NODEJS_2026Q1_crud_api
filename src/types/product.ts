export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

export interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

export type UpdateProductInput = Partial<Omit<Product, 'id'>>;
