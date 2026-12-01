import { stripHtml } from "../utils/html";

const PREVIEW_LENGTH = 60;

const STATUS_LABELS = {
  ACTIVE: "Aktivna",
  INACTIVE: "Neaktivna",
  DRAFT: "Skica",
};

const NotificationsTable = ({ data, onEdit, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Slika</th>
            <th>Naslov</th>
            <th>Tip</th>
            <th>Opis</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((n) => {
            const text = stripHtml(n.description);
            const preview = text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + "..." : text;
            return (
              <tr key={n.id}>
                <td>
                  {n.imagePath && (
                    <img src={`http://localhost:8081/notification/images/${n.imagePath}`} alt="Notification" style={{ width: "60px", height: "40px", objectFit: "cover" }} />
                  )}
                </td>



                <td>{n.title}</td>
                <td>{n.category}</td>
                <td>{preview}</td>
                <td>{STATUS_LABELS[n.state] ?? n.state}</td>
                <td className="text-nowrap">
                  <button className="btn btn-sm btn-primary me-2" onClick={() => onEdit(n.id)}>
                    Uredi
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => onDelete(n.id)}>
                    Obriši
                  </button>
                </td>
              </tr>
            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">Nemate obavijesti.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default NotificationsTable;