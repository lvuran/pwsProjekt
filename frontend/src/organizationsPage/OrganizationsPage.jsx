import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import OrganizationsTable from "../components/OrganizationsTable";

function OrganizationsPage() {
  const navigate = useNavigate();

  const [organizations, setOrganizations] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const res = await axios.get("http://localhost:8081/humanitarian/all", { withCredentials: true }); //dohvat organizacija
        setOrganizations(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti organizacije.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrganizations();
  }, []);

  const selectOrganization = (id) => {
    navigate(`/request/new/${id}`);
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Humanitarne organizacije</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && <OrganizationsTable data={organizations} onSelect={selectOrganization} />}
      </div>
    </>
  );
}

export default OrganizationsPage;