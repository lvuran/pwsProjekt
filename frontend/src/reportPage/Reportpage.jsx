import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import Header from "../header/Header";
import RichTextEditor from "../components/RichTextEditor";
import { stripHtml } from "../utils/html";
import { types } from "../utils/types";

const customIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const ZAGREB = [45.815, 15.9819];

// Listens for clicks on the map. Must be placed INSIDE <MapContainer>.
function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function ReportPage() {
  const navigate = useNavigate();
  const { id } = useParams();          // undefined when creating a new report
  const isEdit = id !== undefined;

  //const [types, setTypes] = useState([]);
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [place, setPlace] = useState("");
  const [address, setAddress] = useState("");
  const [x, setX] = useState(null);   // latitude
  const [y, setY] = useState(null);   // longitude
  const [status, setStatus] = useState("ACTIVE");   // only used when editing

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loadingReport, setLoadingReport] = useState(isEdit);

  // load the list of types from the backend
 /* useEffect(() => {
    const fetchTypes = async () => {
      try {
        const res = await axios.get("http://localhost:8081/report/types", { withCredentials: true }); //dohvat tipova
        setTypes(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti tipove prijava.");
      }
    };
    fetchTypes();
  }, []);*/

  // when editing, load the existing report into the inputs
  useEffect(() => {
    if (!isEdit) return;

    const fetchReport = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/report/${id}`, { withCredentials: true });  //dohvat reporta po id
        const r = res.data;
        setType(r.type ?? "");
        setDescription(r.description ?? "");
        setPlace(r.place ?? "");
        setAddress(r.address ?? "");
        setX(r.x);
        setY(r.y);
        setStatus(r.active);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti prijavu.");
      } finally {
        setLoadingReport(false);
      }
    };
    fetchReport();
  }, [id]);

  // called when the user clicks on the map
  const handleMapClick = async (lat, lng) => {
    setX(lat);
    setY(lng);

    // ask OpenStreetMap which address is at that point, and fill the inputs
    try {
      const res = await axios.get("https://nominatim.openstreetmap.org/reverse", {
        params: { lat: lat, lon: lng, format: "json", "accept-language": "hr" },
      });
      const a = res.data.address || {};
      const street = [a.road, a.house_number].filter(Boolean).join(" ");
      setAddress(street);
      setPlace(a.city || a.town || a.village || a.suburb || "");
    } catch (e) {
      console.error("Greška kod dohvata adrese: ", e);
      // not a problem, the user can type the address manually
    }
  };

  // true/false checks, one per rule
  const typeValid = type !== "";
  const descriptionValid = stripHtml(description).trim() !== "" || description.includes("<img");
  const placeValid = place.trim() !== "";
  const addressValid = address.trim() !== "";
  const locationValid = x !== null && y !== null;

  const isFormValid = () => {
    return typeValid && descriptionValid && placeValid && addressValid && locationValid;
  };

  // statusToSave is "ACTIVE", "DRAFT" or "INACTIVE"
  const saveReport = async (statusToSave) => {
    setSubmitted(true);
    setError("");

    if (!isFormValid()) {
      return;
    }


    // id, posted and userId are NOT sent: the backend handles them.
    const reportDTO = {
      id: id,
      type: type,
      place: place.trim(),
      description: description,
      address: address.trim(),
      x: x,
      y: y,
    };

    try {
      console.log(reportDTO);
      if (isEdit) {
        await axios.patch(`http://localhost:8081/report/update`, reportDTO, { withCredentials: true }); //update reporta
        navigate("/profilePage");      // change to your profile route
      } else {
        await axios.post("http://localhost:8081/report/create", reportDTO, { withCredentials: true });  //novi report
        navigate("/homePage");
      }
    } catch (e) {
      console.error("Greška u spremanju prijave: ", e);
      setError("Prijava nije spremljena. Pokušajte ponovno.");
    }
  };

  // all hooks are above this line, so an early return is safe here
  if (loadingReport) {
    return (
      <>
        <Header></Header>
        <div className="container mt-4">Učitavanje...</div>
      </>
    );
  }

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4" style={{marginTop: "50px"}}>{isEdit ? "Uredi prijavu" : "Nova prijava"}</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card shadow-sm">
          <div className="card-body">

            <div className="mb-3">
              <label htmlFor="type" className="form-label">Tip prijave</label>
              <select
                id="type"
                className={`form-select ${submitted ? (typeValid ? "is-valid" : "is-invalid") : ""}`}
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Odaberi tip...</option>
                {types.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              {submitted && !typeValid && <div className="invalid-feedback">Odaberite tip prijave.</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Opis</label>
              <RichTextEditor value={description} onChange={setDescription} height={300} />
              {submitted && !descriptionValid && (
                <div className="text-danger mt-1">Opis je obavezan.</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Lokacija (kliknite na kartu)</label>
              <div style={{ height: "350px" }}>
                <MapContainer
                  center={locationValid ? [x, y] : ZAGREB}
                  zoom={locationValid ? 16 : 13}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <ClickHandler onMapClick={handleMapClick} />
                  {locationValid && <Marker position={[x, y]} icon={customIcon} />}
                </MapContainer>
              </div>
              {submitted && !locationValid && (
                <div className="text-danger mt-1">Odaberite lokaciju na karti.</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="place" className="form-label">Mjesto</label>
              <input
                type="text"
                id="place"
                className={`form-control ${submitted ? (placeValid ? "is-valid" : "is-invalid") : ""}`}
                value={place}
                onChange={(e) => setPlace(e.target.value)} />
              {submitted && !placeValid && <div className="invalid-feedback">Mjesto je obavezno.</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">Adresa</label>
              <input
                type="text"
                id="address"
                className={`form-control ${submitted ? (addressValid ? "is-valid" : "is-invalid") : ""}`}
                value={address}
                onChange={(e) => setAddress(e.target.value)} />
              {submitted && !addressValid && <div className="invalid-feedback">Adresa je obavezna.</div>}
            </div>

            {isEdit ? (
              <>
                <div className="mb-3">
                  <label htmlFor="status" className="form-label">Status</label>
                  <select
                    id="status"
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="ACTIVE">Aktivna</option>
                    <option value="INACTIVE">Neaktivna</option>
                    <option value="DRAFT">Skica</option>
                  </select>
                </div>
                <button className="btn btn-primary me-2" onClick={() => saveReport(status)}>
                  Spremi izmjene
                </button>
                <button className="btn btn-secondary" onClick={() => navigate("/profile")}>
                  Odustani
                </button>
              </>
            ) : (
              <>
              <div className="text-center">
                <button className="pagigumb me-2" onClick={() => saveReport("ACTIVE")}>
                  Objavi
                </button>
              </div>
                
                {/*<button className="btn btn-secondary" onClick={() => saveReport("DRAFT")}>
                  Spremi kao skicu
                </button>*/}
              </>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default ReportPage;