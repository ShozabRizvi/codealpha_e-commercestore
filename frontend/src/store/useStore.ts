import { create } from 'zustand';

interface UserInfo {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  token: string;
}

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  size?: string;
}

interface AppState {
  userInfo: UserInfo | null;
  cartItems: CartItem[];
  isCartOpen: boolean;
  setUserInfo: (userInfo: UserInfo | null) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
}

const safeParseCartItems = (): CartItem[] => {
  try {
    const item = localStorage.getItem('kodaCartItems');
    return item ? JSON.parse(item) : [];
  } catch (e) {
    return [];
  }
};

const safeParseUserInfo = (): UserInfo | null => {
  try {
    const item = localStorage.getItem('userInfo');
    return item ? JSON.parse(item) : null;
  } catch (e) {
    return null;
  }
};

export const useStore = create<AppState>((set) => ({
  userInfo: safeParseUserInfo(),
  cartItems: safeParseCartItems(),
  isCartOpen: false,
  setUserInfo: (userInfo) => {
    set({ userInfo });
    if (userInfo) {
      localStorage.setItem('userInfo', JSON.stringify(userInfo));
    } else {
      localStorage.removeItem('userInfo');
    }
  },
  addToCart: (item) => set((state) => {
    const existItem = state.cartItems.find((x) => x.cartId === item.cartId);
    let newCartItems;
    if (existItem) {
      newCartItems = state.cartItems.map((x) =>
        x.cartId === existItem.cartId ? item : x
      );
    } else {
      newCartItems = [...state.cartItems, item];
    }
    localStorage.setItem('kodaCartItems', JSON.stringify(newCartItems));
    return { cartItems: newCartItems };
  }),
  removeFromCart: (cartId) => set((state) => {
    const newCartItems = state.cartItems.filter((x) => x.cartId !== cartId);
    localStorage.setItem('kodaCartItems', JSON.stringify(newCartItems));
    return { cartItems: newCartItems };
  }),
  clearCart: () => set(() => {
    localStorage.removeItem('kodaCartItems');
    return { cartItems: [] };
  }),
  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen })
}));
