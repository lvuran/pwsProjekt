import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import NotificationsTable from "../components/NotificationsTable";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 10;

const STATUS_FILTERS = [
  { value: "all", label: "Svi statusi" },
  { value: "ACTIVE", label: "Aktivne" },
  { value: "INACTIVE", label: "Neaktivne" },
  { value: "DRAFT", label: "Skice" },
];

function NotificationControl() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:8081/notification/all", { withCredentials: true });  //dohvat svih obavijesti
        setNotifications(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti obavijesti.");
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);


  const filteredNotifications = useMemo(() => {
    const q = query.trim().toLowerCase();

    return notifications.filter((n) => {
      const matchesStatus = statusFilter === "all" || n.active === statusFilter;
      const matchesQuery = q === "" || (n.title ?? "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [notifications, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pagedNotifications = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredNotifications.slice(start, start + PAGE_SIZE);
  }, [filteredNotifications, currentPage]);

  const editNotification = (id) => {
    navigate(`/notificationPage/${id}/edit`);
  };

  const deleteNotification = async (id) => {
    if (!window.confirm("Jeste li sigurni da želite obrisati obavijest?")) return;

    try {
      await axios.delete(`http://localhost:8081/notification/delete/${id}`, { withCredentials: true });  //brisanje obavijesti po id
      setNotifications(notifications.filter((n) => n.id !== id));
    } catch (e) {
      console.error("Greška kod brisanja: ", e);
      setError("Obavijest nije obrisana.");
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Sve obavijesti</h2>

        <div className="row mb-3">
          <div className="col-md-8 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Traži po naslovu..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </div>
          <div className="col-md-4 mb-2">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            >
              {STATUS_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && (
          <>
            <NotificationsTable
              data={pagedNotifications}
              onEdit={editNotification}
              onDelete={deleteNotification}
              showAuthor
            />
            <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </>
  );
}

export default NotificationControl;