import { useEffect, useState } from "react";
import getData from "../data-retrieve";
import { useUrlStore } from "../store";

interface Category {
  name: string;
  slug: string;
  onSelect: (val: string) => void;
}

export function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const setPath = useUrlStore((state) => state.setPath);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const data = await getData("/categories");
    setCategories(data);
  }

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
