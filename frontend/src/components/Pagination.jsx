const Pagination = ({ page, totalPages, onPageChange }) => {
    return (
        <div className="pagination">
            <button onClick={() => onPageChange(1)} disabled={page === 1}>«</button>
            <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>‹</button>

            <span>Page {page} of {totalPages}</span>

            <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>›</button>
            <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>»</button>
        </div>
    )
}

export default Pagination