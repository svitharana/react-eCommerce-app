import { useEffect } from "react";
import { CategoryList } from "./components/category-list";
import ProductList from "./components/product-list";
import { useProductStore, useUrlStore } from "./store";
import "./App.css";
import SearchBar from "./components/search-bar";
import DropDown from "./components/dropdown";

export default function App() {
  const path = useUrlStore((state) => state.path);
  const params = useUrlStore((state) => state.params);

  const addProducts = useProductStore((state) => state.addProducts);

  useEffect(() => {
    addProducts();
  }, [path, params]);

  return (
    <div className="app-container">
      <div className="search-panel">
        <SearchBar />
      </div>
      <div className="category-panel">
        <CategoryList />
      </div>
      <div className="filter-">
        <DropDown />
      </div>
      <div className="product-panel">
        <ProductList />
      </div>
    </div>
  );
}
