import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import RichTextEditor from "../components/RichTextEditor";
import { stripHtml } from "../utils/html";




function NotificationPage() {
  const navigate = useNavigate();

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [imagePath, setImagePath] = useState("")
    const [type, setType] = useState("")
    const [types, setTypes] = useState([]);

    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);


    useEffect(() => {
        const fetchTypes = async () => {
        try {
            const res = await axios.get("http://localhost:0000/notification/types", { withCredentials: true })
            setTypes(res.data)
        } catch (e) {
            console.error("Greška: ", e)
            setError("Nije moguće dohvatiti tipove obavijesti.")
        }
        };
        fetchTypes();
    }, []);



    const typeValid = type !== ""
    const descriptionValid = stripHtml(description).trim() !== "" || description.includes("<img")
    const titleValid = title.trim() !== ""
    const imagePathValid = imagePath.trim() !== ""


    const isFormValid = () => {
        return typeValid && descriptionValid && titleValid && imagePathValid
    }


  const saveReport = async (status) => {
    setSubmitted(true)
    setError("")

    if (!isFormValid()) {
      return;
    }

    const notificationDTO = {
      type: type,
      title: title.trim(),
      description: description.trim(),
      active: status,
      imagePath: imagePath.trim(),
    };

    try {
      console.log(notificationDTO)
      const response = await axios.post("http://localhost:0000/notification", notificationDTO, { withCredentials: true });
      console.log(response)
      navigate("/")
    } catch (e) {
      console.error("Greška u spremanju obavijesti: ", e)
    };

  };

  return (
    <>
      <Header></Header>
      <div className="container mt-4 mb-4">
        <h2 className="mb-4">Nova Obavijest</h2>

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
              <label htmlFor="place" className="form-label">Naslov</label>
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
              <RichTextEditor value={description} onChange={setDescription} />
                {submitted && !descriptionValid && <div className="text-danger mt-1">Opis je obavezan.</div>}
            </div>



            <div className="col-md-12 justify-content-center align-items-center mb-3">
                <button className="btn btn-secondary mb-2 me-3 mt-2" onClick={() => saveReport("DRAFT")}>Spremi kao skicu</button>
                <button className="btn btn-primary mb-2 me-3 mt-2" onClick={() => saveReport("ACTIVE")}>Objavi</button>

            </div>
            

          </div>

    </>
  );
}

export default NotificationPage;