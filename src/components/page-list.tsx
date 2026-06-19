import Pagination from "../pagination";
import { usePageStore, useUrlStore } from "../store";

export default function () {
  const { params, setParams } = useUrlStore();
  const { pages, currentPage, setCurrentPage } = usePageStore();

  return (
    <div className="border-b mx-10 flex gap-5 justify-center border-slate-200 ">
      {Pagination(currentPage, pages).map((page) => (
        <button
          disabled={page === 0}
          className={`w-10 text-lg pb-1 ${
            page === currentPage ? "text-blue-600" : "text-gray-500"
          }
          ${page === 0 ? "" : "border-b-2 "}
          `}
          key={page}
          onClick={() => {
            setParams({ ...params, limit: 8, skip: (page - 1) * 8 });
            setCurrentPage(page);
          }}
        >
          {page === 0 ? "..." : page}
        </button>
      ))}
    </div>
  );
}
