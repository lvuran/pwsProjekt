import { HELP_TYPE_LABELS } from "../utils/helpTypes";
import React, { useState, useEffect } from "react";
import axios from "axios";
 
const STATUS_LABELS = {
  PENDING: "Na čekanju",
  ACCEPTED: "Prihvaćen",
  REJECTED: "",
};
 
const STATUS_BADGES = {
  PENDING: "bg-secondary",
  ACCEPTED: "bg-success",
  REJECTED: "",
};
 
const getStatus = (r) => {
  if (r.accepted === true) return "ACCEPTED";
  if (r.accepted === false) return "REJECTED";
  return "PENDING";
};
 

const UserRequestsTable = ({ data }) => {
  const [rows, setRows] = useState(data);
  const [orgNames, setOrgNames] = useState({});
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
 

  useEffect(() => {
    setRows(data);
  }, [data]);
 
  useEffect(() => {
    const ids = [...new Set(data.map((r) => r.humanitarianId).filter(Boolean))];
    if (ids.length === 0) return;
 
    const fetchOrganizations = async () => {
      try {
        const results = await Promise.all(
          ids.map((id) =>
            axios.get(`http://localhost:8081/humanitarian/${id}`, {
              withCredentials: true,
            })
          )
        );
        const map = {};
        results.forEach((res, i) => {
          map[ids[i]] = res.data.name;
        });
        setOrgNames(map);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti organizacije.");
      }
    };
 
    fetchOrganizations();
  }, [data]);
 
  const handleDelete = async (id) => {
    if (!window.confirm("Jeste li sigurni da želite obrisati ovaj zahtjev?")) {
      return;
    }
 
    setError(null);
    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:8081/request/delete/${id}`, {
        withCredentials: true,
      });
      setRows((prev) => prev.filter((r) => r.id !== id));
    } catch (e) {
      console.error("Greška kod brisanja: ", e);
      setError("Zahtjev nije obrisan. Pokušajte ponovno.");
    } finally {
      setDeletingId(null);
    }
  };
 
  return (
    <div className="table-responsive">
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Naslov</th>
            <th>Vrsta pomoći</th>
            <th>Organizacija</th>
            <th>Poslano</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const status = getStatus(r);
            return (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{HELP_TYPE_LABELS[r.helpType] ?? r.helpType}</td>
                <td>{orgNames[r.humanitarianId] ?? "…"}</td>
                <td className="text-nowrap">
                  {new Date(r.posted).toLocaleDateString("hr-HR")}
                </td>
                <td>
                  <span className={`badge ${STATUS_BADGES[status]}`}>
                    {STATUS_LABELS[status]}
                  </span>
                </td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-danger"
                    disabled={deletingId === r.id}
                    onClick={() => handleDelete(r.id)}
                  >
                    {deletingId === r.id ? "Brisanje..." : "Obriši"}
                  </button>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                Nemate zahtjeva.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
 
export default UserRequestsTable;