function PaginationFooter({pageNumber, pageSize, setPageNumber, setPageSize, totalCount}){
    const totalPages = Math.ceil(totalCount / pageSize);
const startIndex = (pageNumber - 1) * pageSize;
const endIndex = Math.min(startIndex + pageSize, totalCount);
console.log("tc", totalCount)
console.log("tp", totalPages)
console.log("i", startIndex)
console.log("ei", endIndex)
    return (
        <div className="pagination-bar" style={{justifyContent:"space-between", display:"flex"}}>
  <div className="pagination-controls">
    <button
      disabled={pageNumber === 1}
      onClick={() => setPageNumber((p) => p - 1)}
    >
      &lt;
    </button>

    <span className="active-page">{pageNumber}</span>

    <button
      disabled={pageNumber >= totalPages}
      onClick={() => setPageNumber((p) => p + 1)}
    >
      &gt;
    </button>

    <select
      value={pageSize}
      onChange={(e) => {
        setPageSize(Number(e.target.value));
        setPageNumber(1);
      }}
    >
      <option value={10}>10 / page</option>
      <option value={20}>20 / page</option>
      <option value={50}>50 / page</option>
      <option value={100}>100 / page</option>
    </select>
  </div>

  <div className="pagination-summary">
    Showing <strong>{totalCount === 0 ? 0 : startIndex + 1}</strong> to{" "}
    <strong>{endIndex}</strong> of <strong>{totalCount}</strong>
  </div>
</div>


    );

}
export default PaginationFooter;