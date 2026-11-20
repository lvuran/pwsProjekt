import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import { useNavigate } from "react-router-dom";
import UserReportsTable from "../userReportsTable/UserReportsTable";

function ProfilePage() {


    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [reportsError, setReportsError] = useState("");

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await axios.get("http://localhost:8080/report/user", { withCredentials: true });  //dohvat reportova od korisnika
                setReports(res.data);
            } catch (e) {
                console.error("Error: ", e);
                setReportsError("Could not load reports");
            }
        };
        fetchReports();
    }, []);

    const editReport = (id) => {
        navigate(`/report/${id}/edit`);
    };

    const deleteReport = async (id) => {
        if (!window.confirm("Jeste li sigurni da želite obrisati prijavu?")) return;

        try {
            await axios.delete(`http://localhost:0000/report/delete/${id}`, { withCredentials: true });  //brisanje reporta po id
            setReports(reports.filter((r) => r.id !== id));   // remove it from the list on screen
        } catch (e) {
            console.error("Error deleting report: ", e);
            setReportsError("Could not delete report");
        }
    };




//---------------------------------------------------------------------------------




    const [profile, setProfile] = useState(null);
    const [original, setOriginal] = useState(null);
    const [error, setError] = useState(null);
    const [usernameError, setUsernameError] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
        try {
            const res = await axios.get("http://localhost:8081/me", { withCredentials: true });  //dohvat profila korisnika
            setProfile(res.data);
            setOriginal(res.data);
            console.log(res.data);
        } catch (error) {
            console.error("Error: ", error);
            setError("Could not load profile");
        }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile({ ...profile, [name]: value });
        setSuccess(false);
        if (name === "username") setUsernameError(null);
    };


    const checkUsername = async () => {
        const username = profile.username.trim();
        if (!username || username === original.username) return;

        try {
        const res = await axios.get("http://localhost:8081/user/username-available", {  //provjera dostupnosti username-a
            params: { username: username },
            withCredentials: true,
        });
        if (!res.data) setUsernameError("Username is already taken");
        } catch (error) {
            console.error("Error checking username: ", error);
        }
    };

    const saveProfile = async () => {
        if (usernameError) return;

        const profileDTO = {
            username: profile.username,
            email: profile.email,
            firstName: profile.firstName,
            lastName: profile.lastName,
            address: profile.address,
            phoneNumber: profile.phoneNumber,
        };

        try {
            console.log(profileDTO);
            const response = await axios.put("http://localhost:8081/user/update", profileDTO, { withCredentials: true });  //update profila
            console.log(response);
            setProfile(response.data);
            setOriginal(response.data);
            setSuccess(true);
            setError(null);
            } catch (e) {
                console.error("Error saving profile: ", e);
                if (e.response && e.response.status === 409) {
                    setUsernameError("Username is already taken");
                } else {
                    setError("Could not save changes");
                }
            }
        };

    const cancelChanges = () => {
        setProfile(original);
        setUsernameError(null);
        setSuccess(false);
    };

    if (!profile) {
        return (
        <>
            <Header></Header>
            <div className="container mt-4">{error ? <p className="text-danger">{error}</p> : <p>Loading...</p>}</div>
        </>
        );
    }

    const isChanged = JSON.stringify(profile) !== JSON.stringify(original);





    return (
        <>
        <Header></Header>
        <div className="container mt-4 mb-4">
            <h2 className="mb-4">Profile</h2>

            <div className="card shadow-sm">
            <div className="card-body">

                <div className="mb-3">
                <label htmlFor="username" className="form-label">Username</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    className={`form-control ${usernameError ? "is-invalid" : ""}`}
                    value={profile.username ?? ""}
                    onChange={handleChange}
                    onBlur={checkUsername} />
                {usernameError && <div className="invalid-feedback">{usernameError}</div>}
                </div>

                <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    value={profile.email ?? ""}
                    onChange={handleChange} />
                </div>

                <div className="mb-3">
                <label htmlFor="firstName" className="form-label">First Name</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="form-control"
                    value={profile.firstName ?? ""}
                    onChange={handleChange} />
                </div>

                <div className="mb-3">
                <label htmlFor="lastName" className="form-label">Last Name</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="form-control"
                    value={profile.lastName ?? ""}
                    onChange={handleChange} />
                </div>

                <div className="mb-3">
                <label htmlFor="address" className="form-label">Address</label>
                <input
                    type="text"
                    id="address"
                    name="address"
                    className="form-control"
                    value={profile.address ?? ""}
                    onChange={handleChange} />
                </div>

                <div className="mb-3">
                <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    className="form-control"
                    value={profile.phoneNumber ?? ""}
                    onChange={handleChange} />
                </div>


                <div className="mb-3">
                <label htmlFor="role" className="form-label">Role</label>
                <input
                    type="text"
                    id="role"
                    className="form-control"
                    value={profile.role ?? ""}
                    disabled />
                </div>

                {error && <p className="text-danger">{error}</p>}
                {success && <p className="text-success">Changes saved.</p>}

                <button
                className="btn btn-success me-2"
                onClick={() => saveProfile()}
                disabled={!isChanged || !!usernameError}
                >
                Save changes
                </button>
                <button
                className="btn btn-secondary"
                onClick={() => cancelChanges()}
                disabled={!isChanged}
                >
                Cancel
                </button>

            </div>
            </div>


            <div className="card shadow-sm mt-4">
                <div className="card-body">
                    <h4 className="mb-3">Moje prijave</h4>
                    {reportsError && <p className="text-danger">{reportsError}</p>}
                    <UserReportsTable data={reports} onEdit={editReport} onDelete={deleteReport} />
                </div>
            </div>



        </div>







        </>
    );
}

export default ProfilePage;