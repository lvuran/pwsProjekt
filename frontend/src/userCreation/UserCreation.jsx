import './UserCreation.css';
import Header from '../header/Header'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './UserCreation.css'

function UserCreation() {
    const navigate = useNavigate()

    const [role, setRole] = useState("")
    const [name, setName] = useState("")
    const [surname, setSurname] = useState("")
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [address, setAddress] = useState("")
    const [birthdate, setBirthdate] = useState("")
    const [phoneNum, setPhoneNum] = useState("")
    const [password, setPassword] = useState("")
    const [password2, setPassword2] = useState("")

    const [error, setError] = useState("")
    const [submitted, setSubmitted] = useState(false)
    const [usernameTaken, setUsernameTaken] = useState(false)
        const [emailTaken, setEmailTaken] = useState(false)

    const roleValid = role !== "";
    const emailValid = /^\S+@\S+\.\S+$/.test(email.trim());
    const birthdateValid = birthdate !== "" && new Date(birthdate) <= new Date();
    const passwordValid = password.length >= 8;
    const passwordsMatch = password === password2;
    const phoneValid = /^(\+385|00385|0)\s?[1-9]\d{7,8}$/.test(phoneNum.replace(/[\s\-()]/g, ""));
    

    const isFormValid = () => {
        return roleValid &&
            name.trim() !== "" &&
            surname.trim() !== "" &&
            emailValid &&
            username.trim() !== "" &&
            !usernameTaken &&
            address.trim() !== "" &&
            birthdateValid &&
            !emailTaken &&
            phoneValid &&
            passwordValid &&
            password2 !== "" &&
            passwordsMatch;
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

    const createUser = async (e) => {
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
            role: role,
            address: address.trim(),
            birthdate: birthdate,          // "yyyy-MM-dd"
            phoneNum: phoneNum.trim(),
        };
        const passwordDTO = {
            password: password,
        };
        const registrationDTO = {
            user: appUserDTO,
            password: passwordDTO,
        };

        try {
            
            if (role =="ROLE_HUMANITARIAN") {
                const response = await axios.post("http://localhost:8081/user/register/humanitarian", registrationDTO, { withCredentials: true });  //novi user kreiran od admina
                console.log(response);
            } else if (role == "ROLE_EDITOR") {
                const response = await axios.post("http://localhost:8081/user/register/editor", registrationDTO, { withCredentials: true });  //novi user kreiran od admina
                console.log(response);
            } else if (role == "ROLE_ADMIN") {
                const response = await axios.post("http://localhost:8081/user/register/admin", registrationDTO, { withCredentials: true });  //novi user kreiran od admina
                console.log(response);
            } else {
                const response = await axios.post("http://localhost:8081/user/register", registrationDTO, { withCredentials: true });  //novi user kreiran od admina
                console.log(response);
            }
            
            navigate("/");   // change to your admin page
        } catch (err) {
            console.error("Greška kod stvaranja korisnika: ", err);
            if (err.response && err.response.status === 409) {
                setUsernameTaken(true);
            } else {
                setError("Korisnik nije stvoren. Pokušajte ponovno.");
            }
        }
    };

    return (
        <>
            <Header />
            <div className="container mt-5">

                {error && <div className="alert alert-danger">{error}</div>}

                <form className="row g-3" onSubmit={createUser} noValidate>

                    <div className="row h-100 justify-content-center align-items-center text-center">
                        <h2 className="mb-4">Stvori korisnika</h2>
                    </div>

                    <div className="row h-100 justify-content-center align-items-center">
                        <div className="col-md-6">
                            <label htmlFor="role" className="form-label">Vrsta korisnika:</label>
                            <select
                                id="role"
                                className={`form-select ${submitted ? (roleValid ? "is-valid" : "is-invalid") : ""}`}
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="ROLE_HUMANITARIAN">Humanitarna organizacija</option>
                                <option value="ROLE_EDITOR">Urednik</option>
                                <option value="ROLE_USER">Korisnik</option>
                            </select>
                            {submitted && !roleValid && <div className="invalid-feedback">Odaberite vrstu korisnika.</div>}
                        </div>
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

                    <div className="col-12 mb-4 text-center">
                        <button type="submit" className="pagigumb">
                            Stvori korisnika
                        </button>
                    </div>
                </form>

            </div>
        </>
    );
}

export default UserCreation;