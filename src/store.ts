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

export const useProductStore = create<ProductStoreState>((set) => ({
    products: [],
    setProducts: (items) => set({products: items})
}))