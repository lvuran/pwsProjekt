import { stripHtml } from "../utils/html";

const PREVIEW_LENGTH = 60;

const STATUS_LABELS = {
  ACTIVE: "Aktivna",
  INACTIVE: "Neaktivna",
  DRAFT: "Skica",
};

const AllNotificationsTable = ({ data }) => {
  return (
    <div className="table-responsive" style={{marginTop: "60px"}}>
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Slika</th>
            <th>Naslov</th>
            <th>Tip</th>
            <th>Opis</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((n) => {
            const text = stripHtml(n.description);
            const preview = text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + "..." : text;
            return (

                <div className="container mt-4 mb-4" key={n.id}>
                    {n.imagePath && (
                    <img src={n.imagePath} alt="" style={{objectFit: "cover" , width: "100%", height: "auto"}} />
                  )}
                  <h2>{n.title}</h2>
                  <p>Kategorija: {n.category}</p>
                  <p>{preview}</p>
                </div>

            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">Nema obavijesti.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllNotificationsTable;