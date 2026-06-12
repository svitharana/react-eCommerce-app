import { useCategoryStore, useProductStore } from "../store";
import "./component.css";

export default function ProductList() {
  const products = useProductStore((state) => state.products);
  const categories = useCategoryStore((state) => state.categories);

  return (
    <div className="products-grid">
      {products.map((item) => (
        <div key={item.id} className="product-item">
          <h2>{item.title}</h2>
          <h3>${item.price}</h3>
          <h3>{item.rating}</h3>
          <h3>
            {categories.find((v) => v.slug === item.category)?.name ||
              "No Category"}
          </h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
