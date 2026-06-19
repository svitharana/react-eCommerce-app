export default function Pagination(currentPage: number, lastPage: number) {
  let pages: number[] = [];

  pages.push(1);

  let start = Math.max(2, currentPage - 1);
  let end = Math.min(lastPage - 1, currentPage + 1);

  if (currentPage === 1) {
    end = Math.min(lastPage - 1, 3);
  }

  if (currentPage === lastPage) {
    start = Math.max(2, lastPage - 2);
  }

  if (start > 2) {
    pages.push(0);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (end < lastPage - 1) {
    pages.push(0);
  }

  pages.push(lastPage);

  return pages;
}
