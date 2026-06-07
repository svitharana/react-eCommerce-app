const BASE_URL = "https://dummyjson.com/products"

export interface Params {
    q?: string;
}

export default async function getData(path?: string, params?: Params) {
    const filters = new URLSearchParams(params as Record<string,string>)
    const response = await fetch(`${BASE_URL}${path}?${filters.toString()}`);
    const data = await response.json();
    return data
}