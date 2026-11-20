import { HELP_TYPE_LABELS } from "../utils/helpTypes";

const RequestsTable = ({ data, onOpen }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Naslov</th>
            <th>Vrsta pomoći</th>
            <th>Mjesto</th>
            <th>Objavljeno</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{HELP_TYPE_LABELS[r.helpType] ?? r.helpType}</td>
              <td>{r.place}</td>
              <td className="text-nowrap">{new Date(r.posted).toLocaleString("hr-HR")}</td>
              <td>
                <button className="btn btn-sm btn-primary" onClick={() => onOpen(r.id)}>
                  Otvori
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center text-muted">Nema zahtjeva.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RequestsTable;