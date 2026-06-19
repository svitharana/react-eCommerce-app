import { useEffect } from "react";
import { CategoryList } from "./components/category-list";
import ProductList from "./components/product-list";
import { useProductStore, useUrlStore } from "./store";
// import "./App.css";
import SearchBar from "./components/search-bar";
import DropDown from "./components/dropdown";
import Cart from "./components/cart";
import PageList from "./components/page-list";
import Checkout from "./components/checkout";

export default function App() {
  const path = useUrlStore((state) => state.path);
  const params = useUrlStore((state) => state.params);

  const addProducts = useProductStore((state) => state.addProducts);

  useEffect(() => {
    addProducts();
  }, [path, params]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b-5 border-blue-400 flex justify-around py-5">
        <SearchBar />
        <DropDown />
      </header>
      <main className="flex flex-1 gap-4">
        <aside className="flex-1 shadow-2xl">
          <CategoryList />
        </aside>
        <section className="flex-5 flex flex-col justify-between py-5 9">
          <ProductList />
          <PageList />
        </section>
        <aside className="flex flex-col flex-1 justify-between py-5 shadow-2xl ">
          <Cart />
          <Checkout />
        </aside>
      </main>
    </div>
  );
}
