import { HELP_TYPE_LABELS } from "../utils/helpTypes";

const STATUS_LABELS = {
  PENDING: "Na čekanju",
  ACCEPTED: "Prihvaćen",
  REJECTED: "Odbijen",
};

const STATUS_BADGES = {
  PENDING: "bg-secondary",
  ACCEPTED: "bg-success",
  REJECTED: "bg-danger",
};

const UserRequestsTable = ({ data }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Naslov</th>
            <th>Vrsta pomoći</th>
            <th>Organizacija</th>
            <th>Poslano</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{HELP_TYPE_LABELS[r.helpType] ?? r.helpType}</td>
              <td>{r.humanitarianName}</td>
              <td className="text-nowrap">{new Date(r.posted).toLocaleDateString("hr-HR")}</td>
              <td>
                <span className={`badge ${STATUS_BADGES[r.status] ?? "bg-secondary"}`}>
                  {STATUS_LABELS[r.status] ?? r.status}
                </span>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center text-muted">Nemate zahtjeva.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserRequestsTable;