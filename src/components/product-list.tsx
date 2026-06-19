import { useCartStore, useCategoryStore, useProductStore } from "../store";
import { Star } from "lucide-react";

export default function ProductList() {
  const products = useProductStore((state) => state.products);
  const categories = useCategoryStore((state) => state.categories);
  const addToCart = useCartStore((state) => state.addCartItem);

  return (
    <div className="grid grid-cols-4 gap-6 px-3">
      {products.map((item) => (
        <div
          key={item.id}
          className="border-t-5 border-blue-400  rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-500 p-3 flex flex-col justify-between "
        >
          <div>
            <h2 className="font-medium h-12">{item.title}</h2>
            <div className="flex">
              {Array.from({
                length: 5,
              }).map((_, index) => {
                const isFilled =
                  index < Math.ceil(Number(item.rating.toFixed(1)));
                return (
                  <Star
                    className={`${isFilled ? " fill-amber-400" : " fill-none"} w-4 h-4`}
                  />
                );
              })}
              <h3 className="ml-2 text-xs">{Number(item.rating.toFixed(1))}</h3>
            </div>
            <h3 className="uppercase font-medium text-xs tracking-wider py-0.5 px-1 my-1 rounded-lg   bg-sky-100 w-fit text-blue-800 ">
              {categories.find((v) => v.slug === item.category)?.name ||
                "No Category"}
            </h3>
            <p className="line-clamp-3 italic text-sm text-gray-800 ">
              {item.description}
            </p>
          </div>
          <div className="flex flex-row justify-between border-t mt-5 pt-5 border-slate-400">
            <h3 className="font-bold text-lg my-auto">${item.price}</h3>

            <button
              className="bg-blue-500 hover:bg-indigo-600 transition-colors py-3 px-2 rounded-lg text-sm text-white font-medium my-auto"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
