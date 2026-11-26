import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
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
};

function RequestDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  // which action is running: null, "accept", "reject" or "deactivate"
  const [busyAction, setBusyAction] = useState(null);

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

  // runs one of the three actions, then goes back to the organization home page
  const runAction = async (action, call, errorMessage) => {
    setBusyAction(action);
    setError("");
    try {
      await call();
      navigate("/homePage/organization");
    } catch (e) {
      console.error(`Greška (${action}): `, e);
      setError(errorMessage);
    } finally {
      setBusyAction(null);
    }
  };

  const acceptRequest = () =>
    runAction(
      "accept",
      () => axios.patch(`http://localhost:8081/humanitarian/accept/${id}`, {}, { withCredentials: true }),  // prihvaćanje zahtjeva
      "Zahtjev nije prihvaćen. Pokušajte ponovno."
    );

  const rejectRequest = () => {
    if (!window.confirm("Jeste li sigurni da želite odbiti zahtjev?")) return;
    runAction(
      "reject",
      () => axios.patch(`http://localhost:8081/humanitarian/status/reject/${id}`, {}, { withCredentials: true }),  // odbijanje zahtjeva
      "Zahtjev nije odbijen. Pokušajte ponovno."
    );
  };

  const deactivateRequest = () => {
    if (!window.confirm("Jeste li sigurni da želite deaktivirati zahtjev?")) return;
    runAction(
      "deactivate",
      () => axios.patch(`http://localhost:8081/notification/deactivate/${id}`, {}, { withCredentials: true }),  // deaktivacija
      "Zahtjev nije deaktiviran. Pokušajte ponovno."
    );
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
  const busy = busyAction !== null;

  // pending request: accept and reject are shown together
  const canAcceptOrReject = request.accepted === false && request.active === true;
  // already accepted and still active: can be deactivated
  const canDeactivate = request.accepted === true && request.active === true;

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <Link className="back-link" onClick={() => navigate(-1)}>← Natrag</Link>
        <h2 className="mb-3">{request.title}</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card shadow-sm">
          <div className="card-body">
            <p className="card-text"><strong>Vrsta pomoći:</strong> {HELP_TYPE_LABELS[request.helpType] ?? request.helpType}</p>
            <p className="card-text"><strong>Status:</strong> {STATUS_LABELS[request.status] ?? request.status}</p>
            <p className="card-text"><strong>Objavljeno:</strong> {new Date(request.posted).toLocaleString("hr-HR")}</p>
            <p className="card-text"><strong>Mjesto:</strong> {request.place}</p>
            <p className="card-text"><strong>Adresa:</strong> {request.address}</p>

            {request.requestingUser && <p className="card-text"><strong>Podnositelj:</strong> {request.requestingUser}</p>}
            {request.phoneNum && <p className="card-text"><strong>Telefon:</strong> {request.phoneNum}</p>}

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

            {canAcceptOrReject && (
              <div className="mt-4 text-center">
                <button className="pagigumb me-2 mb-1" onClick={acceptRequest} disabled={busy}>
                  {busyAction === "accept" ? "Prihvaćanje..." : "Prihvati zahtjev"}
                </button>
                <button className="pagigumb me-2 mb-1" onClick={rejectRequest} disabled={busy}>
                  {busyAction === "reject" ? "Odbijanje..." : "Odbij zahtjev"}
                </button>
              </div>
            )}

            {canDeactivate && (
              <div className="col-md-12 mt-4 text-center">
                <button className="pagigumb" onClick={deactivateRequest} disabled={busy}>
                  {busyAction === "deactivate" ? "Deaktiviranje..." : "Deaktiviraj zahtjev"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default RequestDetailsPage;