import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import NotificationTypesTable from "../components/NotificationTypesTable";
import UserNotificationsPage from "../userNotificationsTable/UserNotificationsTable";

function EditorHomePage() {
  const navigate = useNavigate();

  const [types, setTypes] = useState([]);
  const [newType, setNewType] = useState("");
  const [error, setError] = useState("");
  const [typeError, setTypeError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const res = await axios.get("http://localhost:8081/notification/category", { withCredentials: true }); //dohvat tipova obavijesti
        setTypes(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti tipove obavijesti.");
      } finally {
        setLoading(false);
      }
    };
    fetchTypes();
  }, []);

  const addType = async (e) => {
    e.preventDefault();
    setTypeError("");
    setError("");

    const name = newType.trim();
    if (name === "") {
      setTypeError("Unesite naziv tipa.");
      return;
    }
    if (types.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
      setTypeError("Taj tip već postoji.");
      return;
    }

    try {
      const res = await axios.post(`http://localhost:8081/notification/category/create/${encodeURIComponent(name)}`, {}, { withCredentials: true });
    console.log(name);
      const updatedTypes = await axios.get("http://localhost:8081/notification/category",{ withCredentials: true }
      );

      setTypes(updatedTypes.data);
      setNewType("");
    } catch (err) {
      console.error("Greška kod dodavanja tipa: ", err);
      if (err.response && err.response.status === 409) {
        setTypeError("Taj tip već postoji.");
      } else {
        setError("Tip nije dodan. Pokušajte ponovno.");
      }
    }
  };

  const deleteType = async (name) => {
    if (!window.confirm(`Jeste li sigurni da želite obrisati tip "${name}"?`)) return;

    setError("");
    try {
      await axios.delete(`http://localhost:8081/notification/category/delete/${encodeURIComponent(name)}`, 
        {},
        {withCredentials: true}
      );
      setTypes(types.filter((t) => t.name !== name));
    } catch (err) {
      console.error("Greška kod brisanja tipa: ", err);
      if (err.response && err.response.status === 409) {
        setError("Tip se ne može obrisati jer postoje obavijesti s tim tipom.");
      } else {
        setError("Tip nije obrisan.");
      }
    }
  };

  return (
    <>

      <UserNotificationsPage />
      
      {/*<div className="container mt-4 mb-4">
        <h2 className="mb-4">Urednik</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="mb-3">Novi tip obavijesti</h5>
            <form className="row g-2" onSubmit={addType} noValidate>
              <div className="col-md-8">
                <input
                  type="text"
                  className={`form-control ${typeError ? "is-invalid" : ""}`}
                  placeholder="Naziv tipa"
                  value={newType}
                  onChange={(e) => { setNewType(e.target.value); setTypeError(""); }} />
                {typeError && <div className="invalid-feedback">{typeError}</div>}
              </div>
              <div className="col-md-4">
                <button type="submit" className="btn btn-primary">Dodaj tip</button>
              </div>
            </form>
          </div>
        </div>

        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="mb-3">Postojeći tipovi</h5>
            {loading && <p>Učitavanje...</p>}
            {!loading && <NotificationTypesTable data={types} onDelete={deleteType} />}
          </div>
        </div>

        
        <button className="btn btn-secondary mb-2" onClick={() => navigate("/myNotificationPage")}>
          Moje obavijesti
        </button>
        <button className="btn btn-primary me-3 mb-2" onClick={() => navigate("/notificationPage")}>
          Nova obavijest
        </button>
      </div>*/}
    </>
  );
}

export default EditorHomePage;