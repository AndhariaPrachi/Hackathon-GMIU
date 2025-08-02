export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'student' | 'faculty';
  studentId?: string;
  department?: string;
  wallet: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snacks' | 'beverages';
  image: string;
  available: boolean;
  preparationTime: number; // in minutes
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  orderTime: Date;
  pickupTime?: Date;
  paymentMethod: 'wallet' | 'cash';
}

export interface OrderItem {
  menuItemId: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

export interface Feedback {
  id: string;
  userId: string;
  userName: string;
  menuItemId?: string;
  menuItemName?: string;
  rating: number;
  comment: string;
  date: Date;
  category: 'food' | 'service' | 'cleanliness' | 'general';
}

export interface WalletTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  date: Date;
  orderId?: string;
}