import { stripHtml } from "../utils/html";
import './UserReportsTable.css'

const PREVIEW_LENGTH = 60;

const STATUS_LABELS = {
  ACTIVE: "Aktivna",
  INACTIVE: "Neaktivna",
  DRAFT: "Skica",
};

const UserReportsTable = ({ data, onEdit, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Tip</th>
            <th>Opis</th>
            <th>Mjesto</th>
            <th>Objavljeno</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((report) => {
            const text = stripHtml(report.description);
            const preview = text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + "..." : text;
            return (
              <tr key={report.id}>
                <td>{report.type}</td>
                <td>{preview}</td>
                <td>{report.place}</td>
                <td className="text-nowrap">{new Date(report.posted).toLocaleDateString("hr-HR")}</td>
                <td>{STATUS_LABELS[report.active] ?? report.active}</td>
                <td className="text-nowrap">
                  <button className="btn btn-sm btn-primary me-2" onClick={() => onEdit(report.id)} id="gumb">
                    Uredi
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => onDelete(report.id)} id="gumb">
                    Obriši
                  </button>
                </td>
              </tr>
            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">Nemate prijava.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserReportsTable;