const BASE_URL = "https://dummyjson.com/products"

export default async function getData(path?: string) {
    const response = await fetch(`${BASE_URL}${path}`);
    const data = await response.json();
    return data
}