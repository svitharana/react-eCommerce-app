import { useCartStore } from "../store";

export default function Cart() {
  const cart = useCartStore((state) => state.cart);
  return (
    <div className="px-2">
      <h2 className="uppercase text-md font-bold mb-5">Cart</h2>
      {cart.map((item) => (
        <div
          className="border-y text-xs border-slate-200 py-2 px-2"
          key={item.id}
        >
          <label className="font-medium line-clamp-1">{item.title}</label>
          <div className="flex justify-between px-5 italic">
            <label>${item.price}</label>
            <label>x{item.quantity}</label>
          </div>
        </div>
      ))}
    </div>
  );
}
