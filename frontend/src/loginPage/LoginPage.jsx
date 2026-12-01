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

       
   <button
      onClick={handleGoogleLogin}
      className="btn btn-light border d-flex align-items-center mx-auto px-4 py-2"
      style={{ maxWidth: "300px" }}
   >
      <img
         src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
         alt="Google logo"
         style={{ width: "20px", height: "20px", marginRight: "10px" }} />
      <span className="fw-medium">Prijavi se sa Google računom</span>
   </button>
        </>
    );

}

export default LoginPage;