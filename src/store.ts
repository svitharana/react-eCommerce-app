import { create } from "zustand";
import getData from "./data-retrieve";

interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  category: string;
  description: string;
}

interface ProductStore {
  products: Product[];
  addProducts: () => Promise<void>;
}
interface Params {
  q: string;
  sortBy?: string;
  order?: string;
  limit: number;
  skip: number;
}

interface UrlStore {
  path: string;
  params: Params;
  setPath: (path: string) => void;
  setParams: (params: Params) => void;
}

interface Category {
  slug: string;
  name: string;
}

interface CategoryStore {
  categories: Category[];
  addCategories: () => Promise<void>;
}

interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  addCartItem: (item: Product) => void;
}

interface PageStore {
  pages: number;
  currentPage: number;
  setPages: (total: number) => void;
  setCurrentPage: (page: number) => void;
}

export const usePageStore = create<PageStore>((set) => ({
  pages: 1,
  currentPage: 1,
  setPages: (total) => {
    const limit = useUrlStore.getState().params.limit;
    set({ pages: Math.ceil(total / limit) });
  },
  setCurrentPage: (page) => {
    set({ currentPage: page });
  },
}));
export const useCartStore = create<CartStore>((set) => ({
  cart: [],
  addCartItem: (item) => {
    set((state) => {
      const itemExists = state.cart.some((cartItem) => cartItem.id === item.id);

      if (itemExists) {
        return {
          cart: state.cart.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
              : cartItem,
          ),
        };
      } else {
        return {
          cart: [...state.cart, { ...item, quantity: 1 }],
        };
      }
    });
  },
}));

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  addCategories: async () => {
    const data = await getData("/categories");
    set({ categories: data });
  },
}));

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  addProducts: async () => {
    const url = useUrlStore.getState();
    const setPages = usePageStore.getState().setPages;

    const data = await getData(url.path, url.params);
    set({ products: data.products });
    setPages(data.total);
  },
}));

export const useUrlStore = create<UrlStore>((set) => ({
  path: "",
  params: { q: "", sortBy: "", order: "", limit: 8, skip: 0 },
  setPath: (path) => {
    set(() => ({ path: path }));
  },
  setParams: (params) => {
    set(() => ({ params: params }));
  },
}));
