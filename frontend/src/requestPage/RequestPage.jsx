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
import { HELP_TYPE_LABELS } from "../utils/helpTypes";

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

function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function RequestPage() {
  const navigate = useNavigate();
  const { humanitarianId } = useParams();

  const [organization, setOrganization] = useState(null);
  const [helpType, setHelpType] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [place, setPlace] = useState("");
  const [address, setAddress] = useState("");
  const [x, setX] = useState(null);
  const [y, setY] = useState(null);

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // load the chosen organization, so we can show its name
  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/humanitarian/${humanitarianId}`, { withCredentials: true });  //dohvat organizacije po id
        setOrganization(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti organizaciju.");
      }
    };
    fetchOrganization();
  }, [humanitarianId]);

  const handleMapClick = async (lat, lng) => {
    setX(lat);
    setY(lng);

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
    }
  };

  const helpTypeValid = helpType !== "";
  const titleValid = title.trim() !== "";
  const descriptionValid = stripHtml(description).trim() !== "" || description.includes("<img");
  const placeValid = place.trim() !== "";
  const addressValid = address.trim() !== "";
  const locationValid = x !== null && y !== null;

  const isFormValid = () => {
    return helpTypeValid && titleValid && descriptionValid && placeValid && addressValid && locationValid;
  };

  const sendRequest = async () => {
    setSubmitted(true);
    setError("");

    if (!isFormValid()) {
      return;
    }

    // id, userId, posted and status are NOT sent: the backend sets them
    const requestDTO = {
      humanitarianId: Number(humanitarianId),
      helpType: helpType,
      title: title.trim(),
      description: description,
      place: place.trim(),
      address: address.trim(),
      x: x,
      y: y,
    };

    try {
      console.log(requestDTO);
      const response = await axios.post("http://localhost:8081/request/create", requestDTO, { withCredentials: true });  //novi zahtjev
      console.log(response);
      navigate("/organizationsPage");
    } catch (e) {
      console.error("Greška kod slanja zahtjeva: ", e);
      setError("Zahtjev nije poslan. Pokušajte ponovno.");
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-2">Novi zahtjev</h2>
        {organization && <p className="text-muted mb-4">Organizacija: <strong>{organization.name}</strong></p>}

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card shadow-sm">
          <div className="card-body">

            <div className="mb-3">
              <label htmlFor="helpType" className="form-label">Vrsta pomoći</label>
              <select
                id="helpType"
                className={`form-select ${submitted ? (helpTypeValid ? "is-valid" : "is-invalid") : ""}`}
                value={helpType}
                onChange={(e) => setHelpType(e.target.value)}
              >
                <option value="">Odaberi vrstu...</option>
                {Object.keys(HELP_TYPE_LABELS).map((key) => (
                  <option key={key} value={key}>{HELP_TYPE_LABELS[key]}</option>
                ))}
              </select>
              {submitted && !helpTypeValid && <div className="invalid-feedback">Odaberite vrstu pomoći.</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="title" className="form-label">Naslov</label>
              <input
                type="text"
                id="title"
                className={`form-control ${submitted ? (titleValid ? "is-valid" : "is-invalid") : ""}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)} />
              {submitted && !titleValid && <div className="invalid-feedback">Naslov je obavezan.</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Opis</label>
              <RichTextEditor value={description} onChange={setDescription} height={300} />
              {submitted && !descriptionValid && <div className="text-danger mt-1">Opis je obavezan.</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Lokacija (kliknite na kartu)</label>
              <div style={{ height: "350px" }}>
                <MapContainer center={ZAGREB} zoom={13} style={{ height: "100%", width: "100%" }}>
                  <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <ClickHandler onMapClick={handleMapClick} />
                  {locationValid && <Marker position={[x, y]} icon={customIcon} />}
                </MapContainer>
              </div>
              {submitted && !locationValid && <div className="text-danger mt-1">Odaberite lokaciju na karti.</div>}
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

            <button className="btn btn-primary me-2" onClick={() => sendRequest()}>
              Pošalji zahtjev
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("/organizations")}>
              Odustani
            </button>

          </div>
        </div>
      </div>
    </>
  );
}

export default RequestPage;