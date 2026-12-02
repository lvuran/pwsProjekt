import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import PendingOrganizationsTable from "../components/PendingOrganizationsTable";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 5;

function AdminHomePage() {
  const [organizations, setOrganizations] = useState([]);
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const res = await axios.get("http://localhost:8081/humanitarian/status/new", { withCredentials: true });  //organizacije sa statusom UNDECIDED
        setOrganizations(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti organizacije.");
      } finally {
        setLoading(false);
      }
    };
    fetchPending();
  }, []);

  const totalPages = Math.max(1, Math.ceil(organizations.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);   // if the last page becomes empty, step back

  const pagedOrganizations = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return organizations.slice(start, start + PAGE_SIZE);
  }, [organizations, currentPage]);



  const approve = async(id) => {
    setBusyId(id);
    setError("");
    try {
      console.log("tu")
      await axios.patch(`http://localhost:8081/humanitarian/status/accept/${id}`, {}, { withCredentials: true });  //odobravanje organizacije
      setOrganizations(organizations.filter((o) => o.id !== id));
    } catch (e) {
      console.error("Greška: ", e);
      setError("Greška. Pokušajte ponovno.");
    } finally {
      setBusyId(null);
    }
  };

  const reject = async(id) => {
    if (!window.confirm("Jeste li sigurni da želite odbiti ovu organizaciju?")) return;
    setBusyId(id);
    setError("");
    try {
      await axios.patch(`http://localhost:8081/humanitarian/status/reject/${id}`, {}, { withCredentials: true });  //odbijanje organizacije
      setOrganizations(organizations.filter((o) => o.id !== id));
    } catch (e) {
      console.error("Greška: ", e);
      setError("Greška. Pokušajte ponovno.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Administrator</h2>

        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="mb-3">
              Organizacije na čekanju {!loading && `(${organizations.length})`}
            </h4>

            {error && <div className="alert alert-danger">{error}</div>}
            {loading && <p>Učitavanje...</p>}

            {!loading && (
              <>
                <PendingOrganizationsTable
                  data={pagedOrganizations}
                  onApprove={approve}
                  onReject={reject}
                  busyId={busyId}
                />
                <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminHomePage;