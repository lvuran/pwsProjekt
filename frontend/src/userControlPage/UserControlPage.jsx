import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import UsersTable from "../components/UsersTable";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";

const PAGE_SIZE = 10;

function UserControlPage() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:8081/user/all", { withCredentials: true });  //dohvat svih korisnika
        setUsers(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti korisnike.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);


  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === "") return users;
    return users.filter((u) => (u.username ?? "").toLowerCase().includes(q));
  }, [users, query]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pagedUsers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredUsers.slice(start, start + PAGE_SIZE);
  }, [filteredUsers, currentPage]);

  const changeRole = async (id, newRole) => {
    setBusyId(id);
    setError("");
    try {
      await axios.patch(`http://localhost:8081/user/${id}/role`, { role: newRole }, { withCredentials: true });  //promjena uloge
      setUsers(users.map((u) => (u.id === id ? { ...u, role: newRole } : u)));
    } catch (e) {
      console.error("Greška kod promjene uloge: ", e);
      setError("Uloga nije promijenjena.");
    } finally {
      setBusyId(null);
    }
  };

  const deleteUser = async (id, username) => {
    if (!window.confirm(`Jeste li sigurni da želite obrisati korisnika "${username}"?`)) return;

    setBusyId(id);
    setError("");
    try {
      await axios.delete(`http://localhost:8081/user/delete/${id}`, { withCredentials: true });  //brisanje korisnika
      setUsers(users.filter((u) => u.id !== id));
    } catch (e) {
      console.error("Greška kod brisanja: ", e);
      setError("Korisnik nije obrisan.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Upravljanje korisnicima</h2>

        <div className="row mb-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Traži po korisničkom imenu..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p>Učitavanje...</p>}

        {!loading && (
          <>
            <UsersTable
              data={pagedUsers}
              currentUserId={user?.id}
              busyId={busyId}
              onRoleChange={changeRole}
              onDelete={deleteUser}
            />
            <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </>
  );
}

export default UserControlPage;