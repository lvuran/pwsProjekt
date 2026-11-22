import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import NotificationsTable from "../components/NotificationsTable";

function UserNotificationsPage() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:8081/notification/user", { withCredentials: true });  //dohvat obavijesti koje je kreirao korisnik
        setNotifications(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti obavijesti.");
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const editNotification = (id) => {
    navigate(`/notification/${id}/edit`);
  };

  const deleteNotification = async (id) => {
    if (!window.confirm("Jeste li sigurni da želite obrisati obavijest?")) return;

    try {
      await axios.delete(`http://localhost:8081/notification/delete/${id}`, { withCredentials: true });  //brisanje obavijesti po id
      setNotifications(notifications.filter((n) => n.id !== id));   // remove it from the screen
    } catch (e) {
      console.error("Greška kod brisanja: ", e);
      setError("Obavijest nije obrisana.");
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Moje obavijesti</h2>
          <button className="btn btn-primary" onClick={() => navigate("/notification/new")}>
            Nova obavijest
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && (
          <NotificationsTable data={notifications} onEdit={editNotification} onDelete={deleteNotification} />
        )}
      </div>
    </>
  );
}

export default UserNotificationsPage;