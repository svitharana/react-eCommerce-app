import { useEffect } from "react";
import getData from "./data-retrieve";
import { CategoryList } from "./components/category-list";
import ProductList from "./components/product-list";
import { useProductStore } from "./store";
import "./App.css";

export default function App() {
  useEffect(() => {
    loadProducts();
  }, []);

  const addProducts = useProductStore((state) => state.setProducts);

  async function loadProducts() {
    const data = await getData("");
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
