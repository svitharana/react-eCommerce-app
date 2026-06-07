import { useProductStore } from "../store";
import "./component.css";

export default function ProductList() {
  const products = useProductStore((state) => state.products);
  return (
    <div className="products-grid">
      {products.map((item) => (
        <div key={item.id} className="product-item">
          <h2>{item.title}</h2>
          <h3>${item.price}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
