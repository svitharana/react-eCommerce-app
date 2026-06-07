import { useEffect } from "react";
import getData from "./data-retrieve";
import { CategoryList } from "./components/category-list";
import ProductList from "./components/product-list";
import { useProductStore, useUrlStore } from "./store";
import "./App.css";

export default function App() {
  const path = useUrlStore((state) => state.path);

  useEffect(() => {
    loadProducts(path);
  }, [path]);

  const addProducts = useProductStore((state) => state.setProducts);

  async function loadProducts(path?: string) {
    const data = await getData(path);
    addProducts(data.products);
  }

  return (
    <div className="app-container">
      <div className="category-panel">
        <CategoryList />
      </div>
      <div className="product-panel">
        <ProductList />
      </div>
    </div>
  );
}
