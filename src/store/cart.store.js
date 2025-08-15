import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],
  resetCart: () => set(() => ({ cart: [] })),
  addItemToCart: (newItem) =>
    set((state) => ({ cart: [...state.cart, newItem] })),
  isClose: true,
  toggleIsClose: () => set((state) => ({ isClose: !state.isClose })),
  updateCartQuantity: (newItem) =>
    set((state) => ({
      cart: state.cart.map((item) => {
        console.log(item.name, newItem.name);
        return item.name === newItem.name ? { ...newItem } : item;
      }),
    })),
  removeItemFromCart: (name) =>
    set((state) => ({
      cart: state.cart.filter((item) => {
        return item.name !== name;
      }),
    })),
}));
