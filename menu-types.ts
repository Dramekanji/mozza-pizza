// TypeScript types for Mozza Pizza menu data

export interface MenuSize {
  size: string;
  price: number;
}

export interface MenuItem {
  name: string;
  description: string;
  price?: number;
  sizes?: MenuSize[];
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export interface MenuData {
  categories: MenuCategory[];
}
