import { useEffect } from "react";
import { useCategoryStore, useUrlStore } from "../store";

export function CategoryList() {
  const categories = useCategoryStore((state) => state.categories);
  const addCategories = useCategoryStore((state) => state.addCategories);
  const { setPath, setParams, params } = useUrlStore();

  useEffect(() => {
    addCategories();
  }, []);

  return (
    <div className="flex flex-col pl-3 pt-5">
      {categories.map((category) => (
        <h5
          className="pb-0.5 font-semibold hover:text-blue-600"
          key={category.slug}
          onClick={() => {
            setPath(`/category/${category.slug}`);
            setParams({ ...params, skip: 0 });
          }}
        >
          {category.name}
        </h5>
      ))}
    </div>
  );
}
