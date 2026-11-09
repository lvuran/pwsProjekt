import './RegistrationPage.css';
import Header from '../header/Header'
import { useState } from "react";
import { Link } from "react-router-dom";


function RegistrationPage(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const isFormValid = () => {
        return username.trim() !== "" && password.trim() !== "" && password2.trim() !== "" && password === password2;
    };

    const Register = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (!isFormValid()) {
            //setError("Molimo unesite korisničko ime i lozinku.");
            return;
        }

        setError("");

        console.log("Username:", username);
        console.log("Password:", password);
    };
    return(
        <>
            <Header /><div className="container mt-5">
                


            {error && <div className="alert alert-danger">{error}</div>}

            <form className="row g-3" onSubmit={Register}>
            
                <div className="row h-100 justify-content-center align-items-center">
                    <h2 className="mb-4">Registracija</h2>
                    <div className="col-md-6">
                    <label htmlFor="username" className="form-label">Korisničko ime</label>
                    <input
                        type="text"
                        className={`form-control ${submitted ? (username.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} />
                    {submitted && username.trim() === "" && <div className="invalid-feedback">Korisničko ime je obavezno.</div>}
                    </div>
                </div>




                
                <div className="row h-100 justify-content-center align-items-center">
                    <div className="col-md-6">
                    <label htmlFor="password" className="form-label">Lozinka</label>
                    <input
                        type="password"
                        className={`form-control ${submitted ? (password.trim() === "" ? "is-invalid" : "is-valid") : ""}`}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                    {submitted && password.trim() === "" && <div className="invalid-feedback">Lozinka je obavezna.</div>}
                    </div>
                </div>
                <div className="row h-100 justify-content-center align-items-center">
                    <div className="col-md-6">
                    <label htmlFor="password2" className="form-label">Ponovite lozinku</label>
                    <input
                        type="password"
                        className={`form-control ${submitted ? (password2.trim() === "" ? "is-invalid" : password2!==password ? "is-invalid" : "is-valid") : ""}`}
                        id="password2"
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)} />
                    {submitted && password2.trim() === "" && <div className="invalid-feedback">Potvrdite lozinku.</div>}
                    {submitted && password2!==password && <div className="invalid-feedback">Lozinke se ne podudaraju.</div>}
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

export default RegistrationPage;