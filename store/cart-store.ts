import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  Id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
}
interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item: CartItem) => {
        const existingItem = get().items.find((i) => i.Id === item.Id);
        if (existingItem) {
          set({
            items: get().items.map((i) =>
              i.Id === item.Id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },
      removeItem: (id: string) => {
        set((state) => ({
          items: state.items
            .map((item) =>
              item.Id === id
                ? {
                    ...item,
                    quantity: item.quantity > 1 ? item.quantity - 1 : 0,
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        }));
      },
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "cart",
    }
  )
);
