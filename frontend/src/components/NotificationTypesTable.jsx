const NotificationTypesTable = ({ data, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Tip obavijesti</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(t.name)}>
                  Obriši
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="2" className="text-center text-muted">Nema tipova.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default NotificationTypesTable;