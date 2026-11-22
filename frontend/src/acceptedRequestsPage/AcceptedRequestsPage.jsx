import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import RequestsTable from "../components/RequestsTable";

function AcceptedRequestsPage() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:8081/humanitarian/accepted", { withCredentials: true });  // dohvat prihvaćenih requestova
        setRequests(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti zahtjeve.");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const openRequest = (id) => {
    navigate(`/request/${id}`);
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Prihvaćeni zahtjevi</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && <RequestsTable data={requests} onOpen={openRequest} />}
      </div>
    </>
  );
}

export default AcceptedRequestsPage;