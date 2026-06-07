import { useEffect } from "react";
import getData, { type Params } from "./data-retrieve";
import { CategoryList } from "./components/category-list";
import ProductList from "./components/product-list";
import { useProductStore, useUrlStore } from "./store";
import "./App.css";
import SearchBar from "./components/search-bar";

export default function App() {
  const path = useUrlStore((state) => state.path);
  const params = useUrlStore((state) => state.params);

  useEffect(() => {
    loadProducts(path, params);
  }, [path, params]);

  const addProducts = useProductStore((state) => state.setProducts);

  async function loadProducts(path?: string, params?: Params) {
    const data = await getData(path, params);
    addProducts(data.products);
  }

  return (
    <div className="app-container">
      <div className="search-panel">
        <SearchBar />
      </div>
      <div className="category-panel">
        <CategoryList />
      </div>
      <div className="product-panel">
        <ProductList />
      </div>
    </div>
  );
}
