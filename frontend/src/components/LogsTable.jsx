const LogsTable = ({ data }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Vrijeme</th>
            <th>Status</th>
            <th>Mjesto</th>
            <th>Opis</th>
          </tr>
        </thead>
        <tbody>
          {data.map((log) => (
            <tr key={log.id}>
              <td className="text-nowrap">{new Date(log.timestamp).toLocaleString("hr-HR")}</td>
              <td>{log.level}</td>
              <td>{log.logger}</td>
              <td>{log.message}</td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center text-muted">Nema zapisa.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LogsTable;