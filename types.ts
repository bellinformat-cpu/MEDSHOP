
export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: 'Dresses' | 'Trousers' | 'Shoes';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  email: string;
  password: string;
}
