import Select from "react-select";
import { useUrlStore } from "../store";

export default function DropDown() {
  const params = useUrlStore((state) => state.params);
  const setParams = useUrlStore((state) => state.setParams);

  const displayOrderBy =
    params.sortBy == "title"
      ? ["Ascending (A - Z)", "Descending (Z - A)"]
      : ["Low to High", "High to Low"];

  const sortOptions = [
    { value: "price", label: "Sort by Price" },
    { value: "title", label: "Sort by Title" },
    { value: "rating", label: "Sort by Rating" },
  ];
  const orderOptions = [
    { value: "asc", label: displayOrderBy[0] },
    { value: "desc", label: displayOrderBy[1] },
  ];

  return (
    <div className="flex gap-3 w-1/4  my-auto text-sm font-medium">
      <div className="w-full">
        <Select
          className=""
          isSearchable={false}
          placeholder="Sort by..."
          options={sortOptions}
          onChange={(option) => setParams({ ...params, sortBy: option?.value })}
        />
      </div>
      <div className="w-full">
        <Select
          isSearchable={false}
          placeholder="Order by..."
          options={orderOptions}
          onChange={(option) => setParams({ ...params, order: option?.value })}
        />
      </div>
    </div>
  );
}
