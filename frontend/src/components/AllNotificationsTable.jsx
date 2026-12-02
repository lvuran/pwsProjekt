import { stripHtml } from "../utils/html";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify'

const PREVIEW_LENGTH = 60;

const STATUS_LABELS = {
  ACTIVE: "Aktivna",
  INACTIVE: "Neaktivna",
  DRAFT: "Skica",
};

const AllNotificationsTable = ({ data }) => {
  return (
    <div className="table-responsive" style={{marginTop: "60px"}}>

          {data.map((n) => {
            const text = stripHtml(n.description);
            const preview = text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + "..." : text;
            return (
                <>
                <article className="post-card" key={n.id}>
                        <div className="post-meta">
                          <h2>{n.title}</h2>
                          
                            {n.imagePath && (
                              <img src={`http://localhost:8081/notification/images/${n.imagePath}`}
    alt="Notification" style={{objectFit: "cover" , width: "15%", height: "auto"}} />
                            )}

                            {n.posted && (
                                <span className="post-date">
                                    {new Date(n.posted).toLocaleDateString('hr-HR')}
                                </span>
                            )}
                        </div>
                        <p>Kategorija: {n.category}</p>
                        <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(n.description) }}></p>
                        <p>Autor: {n.userName}</p>
                        <p>Objavljeno: {new Date(n.time).toLocaleString("hr-HR")}</p>


                    </article>
                </>

            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">Nema obavijesti.</td>
            </tr>
          )}

    </div>
  );
};

export default AllNotificationsTable;