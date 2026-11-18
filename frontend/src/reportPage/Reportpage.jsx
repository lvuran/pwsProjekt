import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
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

// Leaflet's default marker image breaks with Vite, this fixes it
const customIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const ZAGREB = [45.815, 15.9819]

// Small component that listens for clicks on the map.
// It must be placed INSIDE <MapContainer>.
function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng)
    },
  });
  return null;
}

function ReportPage() {
  const navigate = useNavigate();

    const [types, setTypes] = useState([])
    const [type, setType] = useState("")
    const [description, setDescription] = useState("")
    const [place, setPlace] = useState("")
    const [address, setAddress] = useState("")
    const [x, setX] = useState(null)   // latitude
    const [y, setY] = useState(null)  // longitude

    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);


    useEffect(() => {
        const fetchTypes = async () => {
        try {
            const res = await axios.get("http://localhost:0000/report/types", { withCredentials: true })
            setTypes(res.data)
        } catch (e) {
            console.error("Greška: ", e)
            setError("Nije moguće dohvatiti tipove prijava.")
        }
        };
        fetchTypes();
    }, []);

    // called when the user clicks on the map
    const handleMapClick = async (lat, lng) => {
        setX(lat)
        setY(lng)

    // ask OpenStreetMap which address is at that point, and fill the inputs
    try {
        const res = await axios.get("https://nominatim.openstreetmap.org/reverse", {
            params: { lat: lat, lon: lng, format: "json", "accept-language": "hr" },
        });
        const a = res.data.address || {}
        const street = [a.road, a.house_number].filter(Boolean).join(" ")
        setAddress(street)
        setPlace(a.city || a.town || a.village || a.suburb || "")
        } catch (e) {
        console.error("Greška kod dohvata adrese: ", e)
        // not a problem, the user can type the address manually
        }
    };

    const typeValid = type !== ""
    const descriptionValid = stripHtml(description).trim() !== "" || description.includes("<img")
    const placeValid = place.trim() !== ""
    const addressValid = address.trim() !== ""
    const locationValid = x !== null && y !== null

    const isFormValid = () => {
        return typeValid && descriptionValid && placeValid && addressValid && locationValid
    }


  const saveReport = async (status) => {
    setSubmitted(true)
    setError("")

    if (!isFormValid()) {
      return;
    }

    const reportDTO = {
      type: type,
      place: place.trim(),
      description: description.trim(),
      active: status,
      address: address.trim(),
      x: x,
      y: y,
    };

    try {
      console.log(reportDTO)
      const response = await axios.post("http://localhost:0000/report", reportDTO, { withCredentials: true });
      console.log(response)
      navigate("/")
    } catch (e) {
      console.error("Greška u spremanju prijave: ", e)
      setError("Prijava nije spremljena. Pokušajte ponovno.")
    }
  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Nova prijava</h2>

        {error && <div className="alert alert-danger">{error}</div>}


            <div className="mb-3">
              <label htmlFor="type" className="form-label">Tip prijave</label>
              <select
                id="type"
                className={`form-select ${submitted ? (typeValid ? "is-valid" : "is-invalid") : ""}`}
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value=""></option>
                {types.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {submitted && !typeValid && <div className="invalid-feedback">Odaberite tip prijave.</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Opis</label>
              <RichTextEditor value={description} onChange={setDescription} />
                {submitted && !descriptionValid && <div className="text-danger mt-1">Opis je obavezan.</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Lokacija</label>
              <div style={{ height: "350px" }}>
                <MapContainer center={ZAGREB} zoom={13} style={{ height: "100%", width: "100%" }}>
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

            <div className="col-md-12 justify-content-center align-items-center mb-3">
                <button className="btn btn-secondary mb-2 me-3 mt-2" onClick={() => saveReport("DRAFT")}>Spremi kao skicu</button>
                <button className="btn btn-primary mb-2 me-3 mt-2" onClick={() => saveReport("ACTIVE")}>Objavi</button>

            </div>
            

          </div>

    </>
  );
}

export default ReportPage;