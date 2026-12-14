import { create } from 'zustand';

export interface UserInfo {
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
  imageUrl?: string;
}

interface AppState {
  userInfo: UserInfo | null;
  cartItems: CartItem[];
  isCartOpen: boolean;
  setUserInfo: (userInfo: UserInfo | null) => void;
  addToCart: (item: CartItem) => void;
  setCartQuantity: (cartId: string, qty: number) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
}

const safeRead = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const cartStorageKey = (userInfo: UserInfo | null) =>
  userInfo?._id ? `kodaCartItems:user:${userInfo._id}` : 'kodaCartItems:guest';

const persistCart = (items: CartItem[], userInfo: UserInfo | null) => {
  localStorage.setItem(cartStorageKey(userInfo), JSON.stringify(items));
};

const initialUserInfo = safeRead<UserInfo | null>('userInfo', null);

export const useStore = create<AppState>((set) => ({
  userInfo: initialUserInfo,
  cartItems: safeRead<CartItem[]>(cartStorageKey(initialUserInfo), []),
  isCartOpen: false,

  setUserInfo: (userInfo) => {
    set((state) => {
      // Save the previous account's cart before switching identity.
      persistCart(state.cartItems, state.userInfo);

      if (userInfo) {
        localStorage.setItem('userInfo', JSON.stringify(userInfo));
      } else {
        localStorage.removeItem('userInfo');
      }

      // Load only the destination account's cart. A new account starts empty.
      const nextCart = safeRead<CartItem[]>(cartStorageKey(userInfo), []);
      return { userInfo, cartItems: nextCart, isCartOpen: false };
    });
  },

  addToCart: (item) => set((state) => {
    const existing = state.cartItems.find((current) => current.cartId === item.cartId);
    const nextItems = existing
      ? state.cartItems.map((current) =>
          current.cartId === item.cartId
            ? { ...current, ...item, qty: current.qty + item.qty }
            : current
        )
      : [...state.cartItems, item];

    persistCart(nextItems, state.userInfo);
    return { cartItems: nextItems };
  }),

  setCartQuantity: (cartId, qty) => set((state) => {
    const nextItems = state.cartItems
      .map((item) => item.cartId === cartId ? { ...item, qty } : item)
      .filter((item) => item.qty > 0);
    persistCart(nextItems, state.userInfo);
    return { cartItems: nextItems };
  }),

  removeFromCart: (cartId) => set((state) => {
    const nextItems = state.cartItems.filter((item) => item.cartId !== cartId);
    persistCart(nextItems, state.userInfo);
    return { cartItems: nextItems };
  }),

  clearCart: () => set((state) => {
    localStorage.removeItem(cartStorageKey(state.userInfo));
    return { cartItems: [] };
  }),

  setIsCartOpen: (isCartOpen) => set({ isCartOpen }),
}));
