import './HumanitarianRegistration.css';
import Header from '../header/Header'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { HELP_TYPE_LABELS } from "../utils/helpTypes";

const ROLE = "ROLE_HUMANITARIAN";

function HumanitarianRegistrationPage() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [address, setAddress] = useState("");
    const [birthdate, setBirthdate] = useState("");
    const [phoneNum, setPhoneNum] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");
    const [helpTypes, setHelpTypes] = useState([]);   // e.g. ["HELP_FOOD", "HELP_MEDICAL"]

    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [usernameTaken, setUsernameTaken] = useState(false);

    const emailValid = /^\S+@\S+\.\S+$/.test(email.trim());
    const birthdateValid = birthdate !== "" && new Date(birthdate) <= new Date();
    const passwordValid = password.length >= 8;
    const passwordsMatch = password === password2;
    const helpTypesValid = helpTypes.length > 0;

    const isFormValid = () => {
        return name.trim() !== "" &&
            surname.trim() !== "" &&
            emailValid &&
            username.trim() !== "" &&
            !usernameTaken &&
            address.trim() !== "" &&
            birthdateValid &&
            phoneNum.trim() !== "" &&
            passwordValid &&
            password2 !== "" &&
            passwordsMatch &&
            helpTypesValid;
    };


    const toggleHelpType = (type) => {
        if (helpTypes.includes(type)) {
            setHelpTypes(helpTypes.filter((t) => t !== type));
        } else {
            setHelpTypes([...helpTypes, type]);
        }
    };

    const Register = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        setError("");

        if (!isFormValid()) {
            return;
        }

        const appUserDTO = {
            name: name.trim(),
            surname: surname.trim(),
            email: email.trim(),
            username: username.trim(),
            role: ROLE,
            address: address.trim(),
            birthdate: birthdate,          // "yyyy-MM-dd"
            phoneNum: phoneNum.trim(),
        };
        const passwordDTO = {
            password: password,
        };
        // id, userId and acceptedRequests are NOT sent: the backend handles them
        const humanitarianDTO = {
            helpTypes: helpTypes,
        };
        const registrationDTO = {
            user: appUserDTO,
            password: passwordDTO,
            humanitarian: humanitarianDTO,
        };

        try {
            console.log(registrationDTO);
            const response = await axios.post("http://localhost:8081/user/register/humanitarian", registrationDTO);  //registracija sa registerDTO (userDTO + passwordDTO + humanitarianDTO)
            console.log(response);
            navigate("/loginPage");
        } catch (err) {
            console.error("Greška kod registracije: ", err);
            if (err.response && err.response.status === 409) {
                setUsernameTaken(true);
            } else {
                setError("Registracija nije uspjela. Pokušajte ponovno.");
            }
        }
    };

    return (
        <>
            <Header />
            <div className="container mt-5">

                {error && <div className="alert alert-danger">{error}</div>}

                <form className="row g-3" onSubmit={Register} noValidate>

                    <div className="row h-100 justify-content-center align-items-center">
                        <h2 className="mb-4">Registracija</h2>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="name" className="form-label">Ime:</label>
                            <input
                                type="text"
                                className={`form-control ${submitted ? (name.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)} />
                            {submitted && name.trim() === "" && <div className="invalid-feedback">Ime je obavezno.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="surname" className="form-label">Prezime:</label>
                            <input
                                type="text"
                                className={`form-control ${submitted ? (surname.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                                id="surname"
                                value={surname}
                                onChange={(e) => setSurname(e.target.value)} />
                            {submitted && surname.trim() === "" && <div className="invalid-feedback">Prezime je obavezno.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input
                                type="email"
                                className={`form-control ${submitted ? (emailValid ? "is-valid" : "is-invalid") : ""}`}
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} />
                            {submitted && email.trim() === "" && <div className="invalid-feedback">Email je obavezan.</div>}
                            {submitted && email.trim() !== "" && !emailValid && <div className="invalid-feedback">Unesite ispravan email.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="username" className="form-label">Korisničko ime:</label>
                            <input
                                type="text"
                                className={`form-control ${submitted ? (username.trim() === "" || usernameTaken ? "is-invalid" : "is-valid") : ""}`}
                                id="username"
                                value={username}
                                onChange={(e) => { setUsername(e.target.value); setUsernameTaken(false); }} />
                            {submitted && username.trim() === "" && <div className="invalid-feedback">Korisničko ime je obavezno.</div>}
                            {submitted && usernameTaken && <div className="invalid-feedback">Korisničko ime je već zauzeto.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="address" className="form-label">Adresa:</label>
                            <input
                                type="text"
                                className={`form-control ${submitted ? (address.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                                id="address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)} />
                            {submitted && address.trim() === "" && <div className="invalid-feedback">Adresa je obavezna.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="birthdate" className="form-label">Datum rođenja:</label>
                            <input
                                type="date"
                                className={`form-control ${submitted ? (birthdateValid ? "is-valid" : "is-invalid") : ""}`}
                                id="birthdate"
                                value={birthdate}
                                onChange={(e) => setBirthdate(e.target.value)} />
                            {submitted && birthdate === "" && <div className="invalid-feedback">Datum rođenja je obavezan.</div>}
                            {submitted && birthdate !== "" && !birthdateValid && <div className="invalid-feedback">Datum ne može biti u budućnosti.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="phoneNum" className="form-label">Broj telefona:</label>
                            <input
                                type="tel"
                                className={`form-control ${submitted ? (phoneNum.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                                id="phoneNum"
                                value={phoneNum}
                                onChange={(e) => setPhoneNum(e.target.value)} />
                            {submitted && phoneNum.trim() === "" && <div className="invalid-feedback">Broj telefona je obavezan.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label className="form-label">Vrste pomoći:</label>
                            {Object.keys(HELP_TYPE_LABELS).map((type) => (
                                <div className="form-check" key={type}>
                                    <input
                                        type="checkbox"
                                        className={`form-check-input ${submitted && !helpTypesValid ? "is-invalid" : ""}`}
                                        id={type}
                                        checked={helpTypes.includes(type)}
                                        onChange={() => toggleHelpType(type)} />
                                    <label htmlFor={type} className="form-check-label">
                                        {HELP_TYPE_LABELS[type]}
                                    </label>
                                </div>
                            ))}
                            {submitted && !helpTypesValid && (
                                <div className="text-danger mt-1">Odaberite barem jednu vrstu pomoći.</div>
                            )}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="password" className="form-label">Lozinka:</label>
                            <input
                                type="password"
                                className={`form-control ${submitted ? (passwordValid ? "is-valid" : "is-invalid") : ""}`}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)} />
                            {submitted && password === "" && <div className="invalid-feedback">Lozinka je obavezna.</div>}
                            {submitted && password !== "" && !passwordValid && <div className="invalid-feedback">Lozinka mora imati najmanje 8 znakova.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="password2" className="form-label">Ponovite lozinku:</label>
                            <input
                                type="password"
                                className={`form-control ${submitted ? (password2 === "" || !passwordsMatch ? "is-invalid" : "is-valid") : ""}`}
                                id="password2"
                                value={password2}
                                onChange={(e) => setPassword2(e.target.value)} />
                            {submitted && password2 === "" && <div className="invalid-feedback">Potvrdite lozinku.</div>}
                            {submitted && password2 !== "" && !passwordsMatch && <div className="invalid-feedback">Lozinke se ne podudaraju.</div>}
                        </div>
                    </div>

                    <div className="col-12 mb-4">
                        <button type="submit" className="btn btn-primary px-4 mb-4">
                            Registracija
                        </button>
                    </div>
                </form>

                <div className="row h-100 justify-content-center align-items-center">
                    <p>Imate profil? <Link to="/loginPage">Prijava</Link></p>
                </div>

            </div>
        </>
    );
}

export default HumanitarianRegistrationPage