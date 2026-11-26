  import React, { useState, useEffect, useMemo } from "react";
  import axios from "axios";
  import { useNavigate } from "react-router-dom";
  import "bootstrap/dist/css/bootstrap.min.css";
  import Header from "../header/Header";
  import NotificationsTable from "../components/NotificationsTable";
  import './UserNotificationsTable.css'

  const STATUS_FILTERS = [
    { value: "all", label: "Svi statusi" },
    { value: "ACTIVE", label: "Aktivne" },
    { value: "INACTIVE", label: "Neaktivne" },
    { value: "DRAFT", label: "Skice" },
  ];

  function UserNotificationsPage() {
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [statusFilter, setStatusFilter] = useState("all");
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

    // only the notifications that match the selected status
    const filteredNotifications = useMemo(() => {
      if (statusFilter === "all") return notifications;
      return notifications.filter((n) => n.active === statusFilter);
    }, [notifications, statusFilter]);


    const editNotification = (id) => {
      navigate(`/notificationPage/${id}/edit`);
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


            <div className="redEditor row">
              <div className="col-sm-12 col-md-4">
                <h2 className="mojeObavijesti">Moje obavijesti</h2>
              </div>

              <div className="col-sm-12 col-md-4">
                <button className="editorgumbi" onClick={() => navigate("/editor/typeControl")}>
                Upravljanje tipovima
                </button>
              </div>

              <div className="col-sm-12 col-md-4">
                <button className="editorgumbi" onClick={() => navigate("/notificationPage")}>
                Nova obavijest
                </button>
              </div>

            </div>

            


          {error && <div className="alert alert-danger">{error}</div>}
          {loading && <p>Učitavanje...</p>}

          {!loading && (
            <>
              <div className="row mb-3">
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    {STATUS_FILTERS.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <NotificationsTable
                data={filteredNotifications}
                onEdit={editNotification}
                onDelete={deleteNotification}
              />
            </>
          )}
        </div>
      </>
    );
  }

  export default UserNotificationsPage;