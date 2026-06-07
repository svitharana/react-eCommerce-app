import {create} from "zustand"

interface Product {
    id: number;
    title: string;
    price: number;
    description: string
}

interface ProductStoreState {
    products: Product[];
    setProducts: (items: Product[]) => void
}
interface Params {
    q: string;
}

interface UrlStore {
    path: string;
    params: Params;
    setPath: (path: string) => void
    setParams: (params: Params) => void
}

export const useProductStore = create<ProductStoreState>((set) => ({
    products: [],
    setProducts: (items) => set({products: items})
}))

export const useUrlStore = create<UrlStore>((set) => ({
    path: "",
    params: {q: ""},
    setPath: (path) => {
        set(() => ({path: path}))
    },
    setParams: (params) => {
        set(() => ({params: params}))
    }
}))