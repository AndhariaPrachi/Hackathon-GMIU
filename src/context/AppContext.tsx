import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, MenuItem, Order, Feedback, WalletTransaction } from '../types';

interface AppState {
  currentUser: User | null;
  users: User[];
  menuItems: MenuItem[];
  orders: Order[];
  feedback: Feedback[];
  walletTransactions: WalletTransaction[];
  loading: boolean;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'ADD_MENU_ITEM'; payload: MenuItem }
  | { type: 'UPDATE_MENU_ITEM'; payload: MenuItem }
  | { type: 'DELETE_MENU_ITEM'; payload: string }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER'; payload: Order }
  | { type: 'ADD_FEEDBACK'; payload: Feedback }
  | { type: 'ADD_WALLET_TRANSACTION'; payload: WalletTransaction }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AppState = {
  currentUser: null,
  users: [
    {
      id: 'admin1',
      email: 'admin@campus.edu',
      name: 'Admin User',
      role: 'admin',
      wallet: 0,
    },
    {
      id: 'student1',
      email: 'john@student.edu',
      name: 'John Doe',
      role: 'student',
      studentId: 'CS2021001',
      department: 'Computer Science',
      wallet: 150.00,
    },
  ],
  menuItems: [
    {
      id: '1',
      name: 'Paneer Sweet Corn Dosa',
      price: 90,
      category: 'lunch',
      image: 'https://i.pinimg.com/736x/d5/07/d0/d507d09ba4c626f379058a9d4b922d1e.jpg',
      available: true,
      preparationTime: 25,
    },
    {
      id: '2',
      name: 'Veggie Burger',
      price: 60,
      category: 'lunch',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=300',
      available: true,
      preparationTime: 15,
    },
    {
      id: '3',
      name: 'Fresh Coffee',
      price: 50,
      category: 'beverages',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=300',
      available: true,
      preparationTime: 5,
    },
    {
      id: '4',
      name: 'White Sause Pasta',
      price: 90,
      category: 'breakfast',
      image: 'https://i.pinimg.com/1200x/e8/68/c8/e868c8f4d0928bcb470fcf4e69c212cc.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '5',
      name: 'Frankie',
      price: 70,
      category: 'breakfast',
      image: 'https://thumbs.dreamstime.com/b/street-style-veg-schezwan-aloo-frankie-roll-street-style-veg-schezwan-aloo-frankie-roll-schezwan-cuisine-asia-chinese-cuisine-127133576.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '6',
      name: 'Fries',
      price: 50,
      category: 'breakfast',
      image: 'https://i.pinimg.com/1200x/7d/00/7a/7d007af9a8c4c200cd5baed0fbc5a616.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '7',
      name: 'Samosa',
      price: 30,
      category: 'breakfast',
      image: 'https://i.pinimg.com/1200x/6e/94/33/6e94333a677c9b292a9ae14221b13dfa.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '8',
      name: 'Garlic Bread',
      price: 80,
      category: 'lunch',
      image: 'https://i.pinimg.com/1200x/58/5b/b7/585bb77bcceae48e050e6184395334bf.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '9',
      name: 'Coldrinks',
      price: 60,
      category: 'beverages',
      image: 'https://t4.ftcdn.net/jpg/03/49/80/15/360_F_349801592_MX0ZnIl6pXNQH4srBoJEhJCSxlhUTDpf.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '10',
      name: 'Icecreme',
      price: 40,
      category: 'beverages',
      image: 'https://i.ytimg.com/vi/c1zcdurOPck/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCHF9ziaCSdbIDUD7qJen-D3rT-ow',
      available: true,
      preparationTime: 10,
    },
    {
      id: '11',
      name: 'Jini Roll Dosa',
      price: 90,
      category: 'lunch',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT695hxuT165OpmbnA7py_8u8gi_ohJwAOpQ&s',
      available: true,
      preparationTime: 10,
    },
    {
      id: '12',
      name: 'GJ-4 Dosa',
      price: 110,
      category: 'lunch',
      image: 'https://content.jdmagicbox.com/v2/comp/surat/x1/0261px261.x261.250409081459.p7x1/catalogue/gj-4-mysore-and-fancy-dosa-surat-dosa-outlets-ran1jqsk4m.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '13',
      name: 'Vada Pav',
      price: 25,
      category: 'breakfast',
      image: 'https://ministryofcurry.com/wp-content/uploads/2024/06/vada-pav-3.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '14',
      name: 'Dabeli',
      price: 35,
      category: 'breakfast',
      image: 'https://b.zmtcdn.com/data/pictures/0/20180670/927a7ef45807717fb7e947f073febb48.jpg?fit=around|960:500&crop=960:500;*,*',
      available: true,
      preparationTime: 10,
    },
    {
      id: '15',
      name: 'Pav Bhaji',
      price: 110,
      category: 'lunch',
      image: 'https://images.lifestyleasia.com/wp-content/uploads/sites/7/2022/02/01171428/YFL-Pav-Bhaji-3.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '16',
      name: 'Chole Bhature',
      price: 130,
      category: 'lunch',
      image: 'https://thewhiskaddict.com/wp-content/uploads/2024/08/IMG_0727-scaled.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '17',
      name: 'Club Sandwich',
      price: 90,
      category: 'breakfast',
      image: 'https://recipes.timesofindia.com/thumb/83740315.cms?width=1200&height=900',
      available: true,
      preparationTime: 10,
    },
    {
      id: '18',
      name: 'Meggie',
      price: 35,
      category: 'breakfast',
      image: 'https://c.ndtvimg.com/2023-07/2m45jplo_maggi-noodles-generic-1200_625x300_17_July_23.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886',
      available: true,
      preparationTime: 10,
    },
    {
      id: '19',
      name: 'Puff',
      price: 20,
      category: 'breakfast',
      image: 'https://www.hotbreads.co.in/cdn/shop/products/0I4A5207_1000x1000.jpg?v=1643562984',
      available: true,
      preparationTime: 10,
    },
    {
      id: '20',
      name: 'Manchurian',
      price: 60,
      category: 'breakfast',
      image: 'https://www.awesomecuisine.com/wp-content/uploads/2018/07/cabbage_manchurian_dry.jpg',
      available: true,
      preparationTime: 10,
    },
    {
      id: '21',
      name: 'Cheese Pizza',
      price: 70,
      category: 'lunch',
      image: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/veg_cheese_pizza.webp',
      available: true,
      preparationTime: 10,
    },
    {
      id: '22',
      name: 'Oreo Shake',
      price: 90,
      category: 'beverages',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIH6qwPNTejRr2dORpeJGnrQAbbMwi-PlwlA&s',
      available: true,
      preparationTime: 10,
    },
    {
      id: '23',
      name: 'Cold Coffee',
      price: 75,
      category: 'beverages',
      image: 'https://www.milkmaid.in/sites/default/files/2024-05/Cold-Coffee-335x300.jpg',
      available: true,
      preparationTime: 10,
    },
  ],
  orders: [],
  feedback: [],
  walletTransactions: [],
  loading: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, currentUser: action.payload };
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] };
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(user =>
          user.id === action.payload.id ? action.payload : user
        ),
        currentUser: state.currentUser?.id === action.payload.id ? action.payload : state.currentUser,
      };
    case 'ADD_MENU_ITEM':
      return { ...state, menuItems: [...state.menuItems, action.payload] };
    case 'UPDATE_MENU_ITEM':
      return {
        ...state,
        menuItems: state.menuItems.map(item =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    case 'DELETE_MENU_ITEM':
      return {
        ...state,
        menuItems: state.menuItems.filter(item => item.id !== action.payload),
      };
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id ? action.payload : order
        ),
      };
    case 'ADD_FEEDBACK':
      return { ...state, feedback: [...state.feedback, action.payload] };
    case 'ADD_WALLET_TRANSACTION':
      return { ...state, walletTransactions: [...state.walletTransactions, action.payload] };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};