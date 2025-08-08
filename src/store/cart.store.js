import { create } from "zustand";

export const useCartStore = create((set) => ({
  isClose: true,
  toggleIsClose: () => set((state) => ({ isClose: !state.isClose })),
}));
