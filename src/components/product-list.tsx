import { useProductStore } from "../store";

export default function ProductList() {
  const products = useProductStore((state) => state.products);
  return (
    <>
      {products.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <h3>{item.price}</h3>
          <h3>{item.category}</h3>
        </div>
      ))}
    </>
  );
}
