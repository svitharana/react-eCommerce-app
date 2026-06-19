import { useState } from "react";
import { useUrlStore } from "../store";
import { Search } from "lucide-react";

export default function SearchBar() {
  const { setPath, params, setParams } = useUrlStore();

  const [value, setValue] = useState("");
  return (
    <div className="rounded-4xl w-1/2 flex p-1 bg-gray-100 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-300 ">
      <Search className=" my-auto w-8 h-8 ml-2 text-gray-500" />
      <input
        className=" w-full p-3 outline-none"
        value={value}
        placeholder="Search Products..."
        type="text"
        onChange={(e) => setValue(e.target.value)}
      ></input>
      <button
        className="bg-blue-500 px-4  shadow hover:bg-indigo-600 transition-colors py-2 rounded-4xl text-white font-medium tracking-wide"
        onClick={() => {
          setPath("/search");
          setParams({ ...params, q: value, skip: 0 });
        }}
      >
        Search
      </button>
    </div>
  );
}
