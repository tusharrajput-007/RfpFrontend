const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="row pt-3">
      <div className="col-sm-12 col-md-5">
        <div className="dataTables_info">
          Page {currentPage} of {totalPages}
        </div>
      </div>
      <div className="col-sm-12 col-md-7">
        <ul className="pagination">
          <li className="paginate_button page-item">
            <a
              href="#"
              className="page-link"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage > 1) onPageChange(currentPage - 1);
              }}
              style={{
                pointerEvents: currentPage === 1 ? "none" : "auto",
                opacity: currentPage === 1 ? 0.5 : 1,
              }}
            >
              Previous
            </a>
          </li>
          <li className="paginate_button page-item active">
            <a href="#" className="page-link">
              {currentPage}
            </a>
          </li>
          <li className="paginate_button page-item">
            <a
              href="#"
              className="page-link"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage < totalPages) onPageChange(currentPage + 1);
              }}
              style={{
                pointerEvents: currentPage === totalPages ? "none" : "auto",
                opacity: currentPage === totalPages ? 0.5 : 1,
              }}
            >
              Next
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;
