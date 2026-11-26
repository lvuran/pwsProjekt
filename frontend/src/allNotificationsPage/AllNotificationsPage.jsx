import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import AllNotificationsTable from "../components/AllNotificationsTable";
import './AllNotificationsPage.css'

function AllNotificationsPage() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:8081/notification/all", { withCredentials: true });  //dohvat svih obavijesti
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





  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && (
          <AllNotificationsTable data={notifications} />
        )}
      </div>
    </>
  );
}

export default AllNotificationsPage;