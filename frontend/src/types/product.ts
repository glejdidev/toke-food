
export type ProductVariant = {
  id: string;
  weightGrams: number;
  price: number;
  stock: number;
};


export type Product = {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  category:string;
  tags:string[];
  description: string;
  badge?:string;
  image: string;
  color:string;
  isAvailable: boolean;
  variants: ProductVariant[];
};


