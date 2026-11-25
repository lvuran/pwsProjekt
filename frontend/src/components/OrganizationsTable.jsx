import { HELP_TYPE_LABELS } from "../utils/helpTypes";

const OrganizationsTable = ({ data, onSelect }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Naziv</th>
            <th>Adresa</th>
            <th>Email</th>
            <th>Telefon</th>
            <th>Vrste pomoći</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((org) => (
            <tr key={org.id}>
              <td>{org.name}</td>
              <td>{org.address}</td>
              <td>{org.email}</td>
              <td className="text-nowrap">{org.phoneNum}</td>
              <td>
                {(org.helpTypes ?? []).map((type) => (
                  <span key={type} className="badge bg-primary me-1">
                    {HELP_TYPE_LABELS[type] ?? type}
                  </span>
                ))}
              </td>
              <td>
                <button className="btn btn-sm btn-primary text-nowrap" onClick={() => onSelect(org.id)}>
                  Pošalji zahtjev
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">Nema humanitarnih organizacija.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrganizationsTable;