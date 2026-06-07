import { useState } from "react";
import { useUrlStore } from "../store";

export default function SearchBar() {
  const setPath = useUrlStore((state) => state.setPath);

  const setParams = useUrlStore((state) => state.setParams);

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
          setParams({ q: value });
        }}
      >
        Search
      </button>
    </>
  );
}
