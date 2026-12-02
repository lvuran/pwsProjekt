import './LoginPage.css';
import Header from '../header/Header'
import { useState } from "react";
import GoogleAuth from '../components/GoogleAuth';
import RichTextEditor from '../components/RichTextEditor';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import './LoginPage.css'

function LoginPage(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const navigate = useNavigate();
    const { refreshUser } = useAuth();

     function handleGoogleLogin() {
       
        window.location.href = "http://localhost:8081/oauth2/authorization/google"
     }

    const isFormValid = () => {
        return username.trim() !== "" && password.trim() !== "";
    };

    const Login = async (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (!isFormValid()) {
            //setError("Molimo unesite korisničko ime i lozinku.");
            return;
        }

        setError("");

         try {
        const response = await fetch("http://localhost:8081/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            credentials: "include",
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        if (response.ok) {
            console.log("Login successful!");
            await refreshUser();
            navigate("/homePage");
        } else if (response.status === 401) {
            setError("Pogrešno korisničko ime ili lozinka.");
        } else {
            setError("Došlo je do greške prilikom prijave.");
        }

    } catch (error) {
        console.error("Login error:", error);
        setError("Nije moguće povezati se s poslužiteljem.");
    }
    };

    return(

        <>
        <Header /><div className="container mt-5">



        {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-3" onSubmit={Login}>
      
        <div className="row h-100 justify-content-center align-items-center">
            <h2 className="mb-4 text-center">Prijava</h2>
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



        
        <div className="row mb-2 h-100 justify-content-center align-items-center">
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


       
        <div className="col-md-12 text-center mb-2">
          <button type="submit" className="pagigumb">
            Prijava
          </button>
        </div>
      </form>

      <br></br>
      <div className="col-md-12 text-center mb-2">
          <button className="pagigumb" onClick={() => navigate("/reportPage")}>
            Prijava katastrofe bez profila
          </button>
        </div>
        <br></br>

      <div className="row h-100 justify-content-center align-items-center text-center">
        <p>Nemate profil? <Link to="/chooseRole">Registracija</Link></p>
      </div>


    </div>

    <div className="row align-items-center justify-content-center mt-5 mb-5">
                    <div className="col-md-8 text-center">
                        Ova stranica nudi Vam usluge pregleda prijavljenih katastrofa, prijave vlastitih katastrofa, te pregled svih obavijesti. Za prijavu vlastitih katastrofa i pregled obavijesti potrebno je imati korisnički račun. Ukoliko ga nemate, možete se registrirati ili prijaviti katastrofu bez profila.
                        Kao prijavljeni korisnik imate mogućnost uređivanja i brisanja vlastitih prijava, te traženje humanitarne pomoći od odobrenih organizacija.
                        U navigaciji na vrhu ili na lijevoj strani ekrana možete pronaći linkove za kretanje po web aplikaciji.
                    </div>
                </div>
        </>
    );

}

export default LoginPage;