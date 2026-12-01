import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import RichTextEditor from "../components/RichTextEditor";
import { stripHtml } from "../utils/html";


function NotificationPage() {
  const navigate = useNavigate();
  const { id } = useParams();          // undefined when creating a new notification
  const isEdit = id !== undefined;
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [type, setType] = useState("");
  const [types, setTypes] = useState([]);
  const [status, setStatus] = useState("ACTIVE");   // only used when editing

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loadingNotification, setLoadingNotification] = useState(isEdit);
  const [uploading, setUploading] = useState(false);

  // load the list of types
  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const res = await axios.get("http://localhost:8081/notification/category", { withCredentials: true }); //dohvat tipova obavijesti
        setTypes(res.data);
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti tipove obavijesti.");
      }
    };
    fetchTypes();
  }, []);

  // when editing, load the existing notification into the inputs
  useEffect(() => {
    if (!isEdit) return;

    const fetchNotification = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/notification/${id}`, { withCredentials: true });  //dohvat obavijesti po id
        const n = res.data;
        setTitle(n.title ?? "");
        setDescription(n.description ?? "");
        setImagePath(n.imagePath ?? "");
        setType(n.category ?? "");
        setStatus(n.state ?? "ACTIVE");
      } catch (e) {
        console.error("Greška: ", e);
        setError("Nije moguće dohvatiti obavijest.");
      } finally {
        setLoadingNotification(false);
      }
    };
    fetchNotification();
  }, [id]);

  const uploadImage = async (notificationId, file, isUpdating) => {
    const formData = new FormData();
    formData.append("file", file);

    const method = isUpdating ? "put" : "post";

    const response = await axios({
        method,
        url: `http://localhost:8081/notification/${notificationId}/image`,
        data: formData,
        withCredentials: true
    });

    return response.data;
};
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        setError("Odabrana datoteka mora biti slika.");
        return;
    }

    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
};

  const typeValid = type !== "";
  const descriptionValid = stripHtml(description).trim() !== "" || description.includes("<img");
  const titleValid = title.trim() !== "";
  const imagePathValid = isEdit || selectedFile !== null;

  const isFormValid = () => {
    return typeValid && descriptionValid && titleValid ;
  };

  // statusToSave is "ACTIVE", "DRAFT" or "INACTIVE"
  const saveNotification = async (statusToSave) => {
    setSubmitted(true);
    setError("");

    if (!isFormValid()) {
      return;
    }

    // id, userId and userName are NOT sent: the backend handles them
    const notificationDTO = {
      id: id,
      category: type,
      title: title.trim(),
      description: description,
     // imagePath: imagePath.trim(),
     state: statusToSave
    };

    try {
      console.log(notificationDTO);
       let notificationId;
      if (isEdit) {
        
        await axios.patch(`http://localhost:8081/notification/update`, notificationDTO, { withCredentials: true }); //update obavijesti
     
        notificationId = id;
      } else {
         const response = await axios.post("http://localhost:8081/notification/create", notificationDTO, { withCredentials: true }); //nova obavijest
     console.log("ovotu");
         console.log(response.data);
         notificationId = response.data;
        }
      console.log(notificationId);

         if (selectedFile) {
          console.log("upload image");
            await uploadImage(
                notificationId,
                selectedFile,
                isEdit && Boolean(imagePath)
            );
        }

      navigate("/homePage/editor");
    } catch (e) {
      console.error("Greška u spremanju obavijesti: ", e);
      setError("Obavijest nije spremljena. Pokušajte ponovno.");
    }
  };

  // all hooks are above this line, so an early return is safe here
  if (loadingNotification) {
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
        <Link to="/homePage/editor" className='back-link'>← Povratak</Link>
        <br></br>
        <br></br>

        <h2 className="mb-4">{isEdit ? "Uredi obavijest" : "Nova obavijest"}</h2>

        {error && <div className="alert alert-danger">{error}</div>}

//TYPE
        <div className="mb-3">
          <label htmlFor="type" className="form-label">Tip obavijesti</label>
          <select
            id="type"
            className={`form-select ${submitted ? (typeValid ? "is-valid" : "is-invalid") : ""}`}
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Odaberi tip...</option>
            {types.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
          {submitted && !typeValid && <div className="invalid-feedback">Odaberite tip obavijesti.</div>}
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
    <label htmlFor="image" className="form-label">
        Slika
    </label>

    <input
        type="file"
        id="image"
        accept="image/png, image/jpeg, image/gif, image/webp"
        className="form-control"
        onChange={handleImageChange}
    />

    {imagePreview && (
        <img
            src={imagePreview}
            alt="Pregled"
            className="mt-2"
            style={{
                maxWidth: "300px",
                maxHeight: "200px",
                objectFit: "contain"
            }}
        />
    )}

    {!selectedFile && imagePath && (
        <p className="text-muted mt-2">
            Postojeća slika: {imagePath}
        </p>
    )}
</div>

        <div className="mb-3">
          <label className="form-label">Opis</label>
          <RichTextEditor value={description} onChange={setDescription} />
          {submitted && !descriptionValid && <div className="text-danger mt-1">Opis je obavezan.</div>}
        </div>


//STATUS
        {isEdit ? (
          <>
            <div className="mb-3">
              <label htmlFor="status" className="form-label">Status</label>
              <select
                id="status"
                className="form-select w-auto"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="ACTIVE">Aktivna</option>
                <option value="INACTIVE">Neaktivna</option>
                <option value="DRAFT">Skica</option>
              </select>
            </div>


            <div className="text-center">
              <button className="btn btn-primary me-2 mb-2" onClick={() => saveNotification(status)}>
              Spremi izmjene
            </button>
            <button className="btn btn-secondary mb-2" onClick={() => navigate("/myNotificationPage")}>
              Odustani
            </button>
            </div>
            
          </>
        ) : (
          <>
            <div className="text-center">
              <button className="btn btn-secondary mb-2 me-3 mt-2" onClick={() => saveNotification("DRAFT")}>
              Spremi kao skicu
            </button>
            <button className="btn btn-primary mb-2 me-3 mt-2" onClick={() => saveNotification("ACTIVE")}>
              Objavi
            </button>
            </div>
            
          </>
        )}
      </div>
    </>
  );
}

export default NotificationPage;