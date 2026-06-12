import { useState } from "react";
import { useUrlStore } from "../store";

export default function SearchBar() {
  const { setPath, params, setParams } = useUrlStore();

  const [value, setValue] = useState("");
  return (
    <>
      <input
        value={value}
        placeholder="Search Products..."
        type="text"
        onChange={(e) => setValue(e.target.value)}
      ></input>
      <button
        onClick={() => {
          setPath("/search");
          setParams({ ...params, q: value });
        }}
      >
        Search
      </button>
    </>
  );
}
