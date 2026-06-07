import { useEffect, useState } from "react";
import getData from "../data-retrieve";

interface Category {
  name: string;
  slug: string;
}

export function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const data = await getData("/categories");
    setCategories(data);
  }

  return (
    <div>
      {categories.map((category) => (
        <h5 key={category.slug} onClick={() => console.log(category.slug)}>
          {category.name}
        </h5>
      ))}
    </div>
  );
}
