import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import LogsTable from "../components/LogsTable";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 20;

function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [usernameInput, setUsernameInput] = useState("");
  const [actionInput, setActionInput] = useState("");
  const [dateFromInput, setDateFromInput] = useState("");
  const [dateToInput, setDateToInput] = useState("");

  const [filters, setFilters] = useState({ level: "", action: "", dateFrom: "", dateTo: "" });

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8081/logs/all", { //dohvat logova
          params: {
            page: page - 1,
            size: PAGE_SIZE,
            level: filters.level,
            action: filters.action,
            dateFrom: filters.dateFrom || undefined,
            dateTo: filters.dateTo || undefined,
          },
          withCredentials: true,
          
        });
        console.log("API RESPONSE:", res.data);
        setLogs(res.data.content);
        setTotalPages(Math.max(1, res.data.totalPages));
        setError("");
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti zapise.");
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [page, filters]);

  const search = () => {
    setFilters({
      level: usernameInput.trim(),
      action: actionInput.trim(),
      dateFrom: dateFromInput,
      dateTo: dateToInput,
    });
    setPage(1);
  };

  const clearFilters = () => {
    setUsernameInput("");
    setActionInput("");
    setDateFromInput("");
    setDateToInput("");
    setFilters({ level: "", action: "", dateFrom: "", dateTo: "" });
    setPage(1);
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Logs</h2>


        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && !error && (
          <>
            <LogsTable data={logs} />
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </>
  );
}

export default LogsPage;