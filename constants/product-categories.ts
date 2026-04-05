export const PRODUCT_CATEGORIES = [
  'Frutas y verduras',
  'Lácteos',
  'Carnes y pescado',
  'Panadería',
  'Bebidas',
  'Limpieza',
  'Despensa',
  'Otros',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
