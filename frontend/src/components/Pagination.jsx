const Pagination = ({ page, totalPages, onPageChange }) => {
    return (
        <div className="d-flex justify-content-center align-items-center gap-2 my-3">
            <button className="btn btn-outline-secondary" onClick={() => onPageChange(1)} disabled={page === 1}>«</button>
            <button className="btn btn-outline-secondary" onClick={() => onPageChange(page - 1)} disabled={page === 1}>‹</button>

            <span className="mx-2 text-nowrap">{page} / {totalPages}</span>

            <button className="btn btn-outline-secondary" onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>›</button>
            <button className="btn btn-outline-secondary" onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>»</button>
        </div>
    )
}

export default Pagination