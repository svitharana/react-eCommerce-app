import { useUrlStore } from "../store";

export default function DropDown() {
  const params = useUrlStore((state) => state.params);
  const setParams = useUrlStore((state) => state.setParams);

  const displayOrderBy =
    params.sortBy == "title"
      ? ["Ascending (A - Z)", "Descending (Z - A)"]
      : ["Low to High", "High to Low"];

  return (
    <>
      <label>Sort By: </label>
      <select
        value={params.sortBy || ""}
        onChange={(e) => setParams({ ...params, sortBy: e.target.value })}
      >
        <option value=""></option>
        <option value="price">Price</option>
        <option value="title">Title</option>
        <option value="rating">Rating</option>
      </select>
      <label>Order By: </label>
      <select
        value={params.order || ""}
        onChange={(e) => setParams({ ...params, order: e.target.value })}
      >
        <option value=""></option>
        <option value="asc">{displayOrderBy[0]}</option>
        <option value="desc">{displayOrderBy[1]}</option>
      </select>
    </>
  );
}
