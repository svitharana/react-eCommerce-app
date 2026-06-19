import { useCartStore } from "../store";

export default function Checkout() {
  const cart = useCartStore((state) => state.cart);
  let totalCost = 0;
  for (const item of cart) {
    totalCost += item.price * item.quantity;
  }
  return (
    <div className="flex justify-between px-1 pt-1 border-t border-slate-300 mx-3">
      <label className="">Total Cost: </label>
      <label>${totalCost.toFixed(2)}</label>
    </div>
  );
}
