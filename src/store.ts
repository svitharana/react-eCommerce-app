import {create} from "zustand"

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
}

interface ProductStoreState {
    products: Product[];
    setProducts: (items: Product[]) => void
}

interface UrlStore {
    path?: string;
    setPath: (path: string) => void
}

export const useProductStore = create<ProductStoreState>((set) => ({
    products: [],
    setProducts: (items) => set({products: items})
}))

export const useUrlStore = create<UrlStore>((set) => ({
    path: "",
    setPath: (path) => {
        set(() => ({path: path}))
    }
}))