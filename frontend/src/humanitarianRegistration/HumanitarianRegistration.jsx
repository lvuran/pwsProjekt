import './HumanitarianRegistration.css';
import Header from '../header/Header'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ROLE = "ROLE_HUMANITARIAN";

const HELP_TYPES = ["ZDRAVSTVENA", "SMJEŠTAJ", "NAMIRNICE"];

function HumanitarianRegistrationPage() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [address, setAddress] = useState("");
    const [phoneNum, setPhoneNum] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");
    const [helpTypes, setHelpTypes] = useState([]);

    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [usernameTaken, setUsernameTaken] = useState(false);
 const [emailTaken, setEmailTaken] = useState(false)
    const emailValid = /^\S+@\S+\.\S+$/.test(email.trim());
    const passwordValid = password.length >= 8;
    const passwordsMatch = password === password2;
    const phoneValid = /^(\+385|00385|0)\s?[1-9]\d{7,8}$/.test(phoneNum.replace(/[\s\-()]/g, ""));

    const isFormValid = () => {
        return name.trim() !== "" &&
            emailValid &&
            username.trim() !== "" &&
            !usernameTaken &&
            !emailTaken &&
            address.trim() !== "" &&
            phoneValid &&
            passwordValid &&
            password2 !== "" &&
            passwordsMatch &&
            helpTypes.length > 0;
    };

    const toggleHelpType = (help, checked) => {
        if (checked) {
            setHelpTypes([...helpTypes, help]);
        } else {
            setHelpTypes(helpTypes.filter((h) => h !== help));
        }
    };
    
    const checkUsername = async () => {
    const value = username.trim();

    if (value === "") {
        setUsernameTaken(false);
        return;
    }

    try {
        const response = await axios.post(
            `http://localhost:8081/user/username-available/${username}`,
            { withCredentials: true }
        );

        // Backend returns false if username is taken
        setUsernameTaken(response.data === false);

    } catch (err) {
        console.error("Error checking username:", err);
    }
};
  const checkEmail = async () => {
    const value = email.trim();

    if (value === "") {
        setEmailTaken(false);
        return;
    }

    try {
        const response = await axios.post(
            `http://localhost:8081/user/email-available/${email}`, {},
            { withCredentials: true }
        );

        // Backend returns false if mail is taken
        setEmailTaken(response.data === false);

    } catch (err) {
        console.error("Error checking mail:", err);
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
            username: username.trim(),
            role: ROLE,
            name: name.trim(),
            email: email.trim(),
            address: address.trim(),
            phoneNum: phoneNum.trim(),
        };

        const passwordDTO = {
            password: password,
        };


        const registrationDTO = {
            user: appUserDTO,
            password: passwordDTO,
            helpTypes: helpTypes,
        };

        try {
            await axios.post("http://localhost:8081/user/register/humanitarian", registrationDTO);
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
                            <label htmlFor="name" className="form-label">Naziv organizacije:</label>
                            <input
                                type="text"
                                className={`form-control ${submitted ? (name.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)} />
                            {submitted && name.trim() === "" && <div className="invalid-feedback">Naziv je obavezan.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="email" className="form-label">Email:</label>
                                              <input
    type="email"
    className={`form-control ${
        submitted
            ? (emailValid && !emailTaken ? "is-valid" : "is-invalid")
            : (emailTaken ? "is-invalid" : "")
    }`}
    id="email"
    value={email}
    onChange={(e) => {
        setEmail(e.target.value);
        setEmailTaken(false);
    }}
    onBlur={checkEmail}
/> {emailTaken && (
    <div className="invalid-feedback">
        Email je već zauzet.
    </div>
)}
                            {submitted && email.trim() === "" && <div className="invalid-feedback">Email je obavezan.</div>}
                            {submitted && email.trim() !== "" && !emailValid && <div className="invalid-feedback">Unesite ispravan email.</div>}
                        </div>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="username" className="form-label">Korisničko ime:</label>
                             <input
                                type="text"
                               className={`form-control ${
        submitted
            ? (username.trim() === "" || usernameTaken
                ? "is-invalid"
                : "is-valid")
            : (usernameTaken ? "is-invalid" : "")
    }`}id="username"
                                value={username}
                                onChange={(e) => { setUsername(e.target.value); setUsernameTaken(false); }}  onBlur={checkUsername} />
                          
                          {usernameTaken && (
    <div className="invalid-feedback">
        Korisničko ime je već zauzeto.
    </div>
)}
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
                            <label htmlFor="phoneNum" className="form-label">Broj telefona:</label>
                            <input
                                type="tel"
                                className={`form-control ${submitted ? (phoneValid ? "is-valid" : "is-invalid") : ""}`}
                                id="phoneNum"
                                value={phoneNum}
                                onChange={(e) => setPhoneNum(e.target.value)} />
                            {submitted && phoneNum.trim() === "" && <div className="invalid-feedback">Broj telefona je obavezan.</div>}
                            {submitted && phoneNum.trim() !== "" && !phoneValid && <div className="invalid-feedback">Unesite ispravan broj telefona (npr. 091 234 5678).</div>}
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

                    <div className="col-12">
                        <div className="row justify-content-center align-items-center">
                            <div className="text-center">
                                <p className="fw-bold">Pomoć koju nudim:</p>
                                {HELP_TYPES.map((help, index) => (
                                    <div className="form-check form-check-inline" key={help}>
                                        <input
                                            className={`form-check-input ${submitted && helpTypes.length === 0 ? "is-invalid" : ""}`}
                                            type="checkbox"
                                            value={help}
                                            id={`help${index}`}
                                            checked={helpTypes.includes(help)}
                                            onChange={(e) => toggleHelpType(help, e.target.checked)}
                                        />
                                        <label className="form-check-label" htmlFor={`help${index}`}>
                                            {help.charAt(0) + help.slice(1).toLowerCase()}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {submitted && helpTypes.length === 0 && (
                            <div className="text-danger text-center mt-1">
                                Odaberite barem jednu vrstu pomoći.
                            </div>
                        )}
                    </div>

                    <div className="col-12 mb-4 text-center">
                        <button type="submit" className="btn btn-primary px-4 mb-4">
                            Registracija
                        </button>
                    </div>
                </form>

                <div className="row h-100 justify-content-center align-items-center text-center">
                    <p>Imate profil? <Link to="/loginPage">Prijava</Link></p>
                </div>

            </div>
        </>
    );
}

export default HumanitarianRegistrationPage