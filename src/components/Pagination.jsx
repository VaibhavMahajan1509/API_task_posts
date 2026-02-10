import { usePosts } from "../context/PostContext";

const Pagination = () => {
  const { currentPage, setCurrentPage, totalPages } = usePosts();

  if (totalPages <= 1) return null;

  // show page numbers around current page: [current-1, current, current+1]
  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, currentPage - 1);
    let end = Math.min(totalPages, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-3 mt-10">
      {/* Prev */}
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        &lt;&lt;
      </button>

      {/* Page Numbers */}
      {getPageNumbers().map((p) => (
        <button
          key={p}
          onClick={() => setCurrentPage(p)}
          className={`w-10 h-10 rounded-full bg-gray-50 `}
        >
          {p}
        </button>
      ))}
       
      {/* Next */}
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        &gt;&gt;
      </button>
    </div>
  );
};

export default Pagination;


