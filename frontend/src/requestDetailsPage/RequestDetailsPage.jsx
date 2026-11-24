import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import "bootstrap/dist/css/bootstrap.min.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import Header from "../header/Header";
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

const STATUS_LABELS = {
  PENDING: "Na čekanju",
  ACCEPTED: "Prihvaćen",
  REJECTED: "Odbijen"
};

function RequestDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [action, setAction] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/request/${id}`, { withCredentials: true });  //dohvaćanje zahtjeva po id
        setRequest(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti zahtjev.");
      }
    };
    fetchRequest();
  }, [id]);

  const acceptRequest = async () => {
    setAction("accepting");
    setError("");
    try {
      await axios.post(`http://localhost:8081/humanitarian/accept/${id}`, {}, { withCredentials: true });  // prihvaćanje zahtjeva
      navigate("/requests/accepted");
    } catch (e) {
      console.error("Greška kod prihvaćanja: ", e);
      setError("Zahtjev nije prihvaćen. Pokušajte ponovno.");
    } finally {
      setAction(null);
    }
  };

  const rejectRequest = async () => {
    setAction("rejecting");
    setError("");
    try {
      await axios.post(`http://localhost:8081/request/deactivate/${id}`, {}, { withCredentials: true });  // odbijanje zahtjeva
      navigate("/requests/incoming");
    } catch (e) {
      console.error("Greška kod prihvaćanja: ", e);
      setError("Zahtjev nije prihvaćen. Pokušajte ponovno.");
    } finally {
      setAction(null);
    }
  };

  if (!request) {
    return (
      <>
        <Header></Header>
        <div className="container mt-4">
          {error ? <p className="text-danger">{error}</p> : <p>Učitavanje...</p>}
        </div>
      </>
    );
  }

  const hasLocation = request.x != null && request.y != null;

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <button className="btn btn-link ps-0 mb-2" onClick={() => navigate(-1)}>← Natrag</button>
        <h2 className="mb-3">{request.title}</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card shadow-sm">
          <div className="card-body">
            <p className="card-text"><strong>Vrsta pomoći:</strong> {HELP_TYPE_LABELS[request.helpType] ?? request.helpType}</p>
            <p className="card-text"><strong>Status:</strong> {STATUS_LABELS[request.status] ?? request.status}</p>
            <p className="card-text"><strong>Objavljeno:</strong> {new Date(request.posted).toLocaleString("hr-HR")}</p>
            <p className="card-text"><strong>Mjesto:</strong> {request.place}</p>
            <p className="card-text"><strong>Adresa:</strong> {request.address}</p>

            {request.userName && <p className="card-text"><strong>Podnositelj:</strong> {request.userName}</p>}
            {request.userPhone && <p className="card-text"><strong>Telefon:</strong> {request.userPhone}</p>}

            <div className="border-top pt-3 mt-3">
              <strong>Opis:</strong>
              <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(request.description) }} />
            </div>

            {hasLocation && (
              <div className="border-top pt-3 mt-3" style={{ height: "300px" }}>
                <MapContainer
                  center={[request.x, request.y]}
                  zoom={15}
                  scrollWheelZoom={false}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[request.x, request.y]} icon={customIcon} />
                </MapContainer>
              </div>
            )}

            {request.status === "PENDING" && (
              <>
              <button className="btn btn-danger mt-4 me-2" onClick={() => rejectRequest()} disabled={action !==null}>
                {action === "rejecting" ? "Odbijanje..." : "Odbij zahtjev"}
              </button>
              <button className="btn btn-success mt-4" onClick={() => acceptRequest()} disabled={action!==null}>
                {action === "accepting" ? "Prihvaćanje..." : "Prihvati zahtjev"}
              </button>
              </>
              
            )}


            {request.status === "ACCEPTED" && (
              <>
              <button className="btn btn-success mt-4" onClick={() => rejectRequest()} disabled={action!==null}>
                {action === "rejecting" ? "Arhiviranje..." : "Završi zahtjev"}
              </button>

              </>
              
            )}


          </div>
        </div>
      </div>
    </>
  );
}

export default RequestDetailsPage;