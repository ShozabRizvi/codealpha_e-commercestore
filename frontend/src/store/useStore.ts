import { create } from 'zustand';

interface UserInfo {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  token: string;
}

interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  imageUrl: string;
}

interface AppState {
  userInfo: UserInfo | null;
  cartItems: CartItem[];
  setUserInfo: (userInfo: UserInfo | null) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

export const useStore = create<AppState>((set) => ({
  userInfo: localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo')!)
    : null,
  cartItems: localStorage.getItem('cartItems')
    ? JSON.parse(localStorage.getItem('cartItems')!)
    : [],
  setUserInfo: (userInfo) => {
    set({ userInfo });
    if (userInfo) {
      localStorage.setItem('userInfo', JSON.stringify(userInfo));
    } else {
      localStorage.removeItem('userInfo');
    }
  },
  addToCart: (item) => set((state) => {
    const existItem = state.cartItems.find((x) => x.productId === item.productId);
    let newCartItems;
    if (existItem) {
      newCartItems = state.cartItems.map((x) =>
        x.productId === existItem.productId ? item : x
      );
    } else {
      newCartItems = [...state.cartItems, item];
    }
    localStorage.setItem('cartItems', JSON.stringify(newCartItems));
    return { cartItems: newCartItems };
  }),
  removeFromCart: (productId) => set((state) => {
    const newCartItems = state.cartItems.filter((x) => x.productId !== productId);
    localStorage.setItem('cartItems', JSON.stringify(newCartItems));
    return { cartItems: newCartItems };
  }),
  clearCart: () => set(() => {
    localStorage.removeItem('cartItems');
    return { cartItems: [] };
  }),
}));
