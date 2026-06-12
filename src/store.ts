import {create} from "zustand"
import getData from "./data-retrieve";

interface Product {
    id: number;
    title: string;
    price: number;
    rating: number;
    category: string;
    description: string
}

interface ProductStore {
    products: Product[];
    addProducts: () => Promise<void>
}
interface Params {
    q: string;
    sortBy: string;
    order: string;
}

interface UrlStore {
    path: string;
    params: Params;
    setPath: (path: string) => void
    setParams: (params: Params) => void
}

interface Category {
    slug: string;
    name: string;
}

interface CategoryStore {
    categories: Category[]
    addCategories: () => Promise<void>
}

export const useCategoryStore = create<CategoryStore>((set) => ({
    categories: [],
    addCategories: async () => {
        const data = await getData("/categories");
        set({categories: data})
    }
}))

export const useProductStore = create<ProductStore>((set) => ({
    products: [],
    addProducts: async () => {
        const url = useUrlStore.getState()
        const data = await getData(url.path, url.params)
        set({products: data.products})
    }
  }
))

export const useUrlStore = create<UrlStore>((set) => ({
    path: "",
    params: {q: "", sortBy: "", order: ""},
    setPath: (path) => {
        set(() => ({path: path}))
    },
    setParams: (params) => {
        set(() => ({params: params}))
    }
}))