import { useEffect } from "react";
import { useCategoryStore, useUrlStore } from "../store";

export function CategoryList() {
  const categories = useCategoryStore((state) => state.categories);
  const addCategories = useCategoryStore((state) => state.addCategories);
  const setPath = useUrlStore((state) => state.setPath);

  useEffect(() => {
    addCategories();
  }, []);

  return (
    <>
      {categories.map((category) => (
        <h5
          key={category.slug}
          onClick={() => setPath(`/category/${category.slug}`)}
        >
          {category.name}
        </h5>
      ))}
    </>
  );
}
