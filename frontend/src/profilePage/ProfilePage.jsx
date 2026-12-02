import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../header/Header";
import { redirect, useNavigate } from "react-router-dom";
import UserReportsTable from "../userReportsTable/UserReportsTable";
import { useAuth } from "../context/AuthContext";
import { HELP_TYPE_LABELS } from "../utils/helpTypes";
import './ProfilePage.css'
import UserRequestsTable from "../components/UserRequestsTable";

function ProfilePage() {
    const navigate = useNavigate();
    const { setUser, refreshUser } = useAuth();

    const [profile, setProfile] = useState(null);
    const [original, setOriginal] = useState(null);
    const [helpTypes, setHelpTypes] = useState([]);
    const [originalHelpTypes, setOriginalHelpTypes] = useState([]);
    const [reports, setReports] = useState([]);
    const [requests, setRequests] = useState([]);
    const [requestsError, setRequestsError] = useState("");

    const [error, setError] = useState(null);
    const [reportsError, setReportsError] = useState("");
    const [usernameError, setUsernameError] = useState(null);
    const [success, setSuccess] = useState(false);

    const isHumanitarian = profile?.role === "ROLE_HUMANITARIAN";
    const isNormalUser = profile?.role === "ROLE_USER";

    const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [passwordError, setPasswordError] = useState("");
const [passwordSuccess, setPasswordSuccess] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get("http://localhost:8081/user/me", { withCredentials: true });  //dohvat profila korisnika
                setProfile(res.data);
                setOriginal(res.data);
              

                if (res.data.role === "ROLE_HUMANITARIAN") {
                    const h = await axios.get(`http://localhost:8081/humanitarian/${res.data.id}`, { withCredentials: true });  //dohvat podataka organizacije
                    setHelpTypes(h.data.helpTypes ?? []);
                    setOriginalHelpTypes(h.data.helpTypes ?? []);

                      console.log(h.data.helpTypes);
                } else if (res.data.role === "ROLE_USER") {
                    try {
                        const r = await axios.get("http://localhost:8081/report/user", { withCredentials: true });  //dohvat reportova od korisnika
                        setReports(r.data);
                    } catch (e) {
                        console.error("Error: ", e);
                        setReportsError("Could not load reports");
                       
                    }

                    try {
                        const q = await axios.get("http://localhost:8081/request/user", { withCredentials: true });  //dohvat zahtjeva korisnika
                        setRequests(Array.isArray(q.data) ? q.data : []);
                    } catch (e) {
                        console.error("Error: ", e);
                        setRequestsError("Could not load requests");
                    }
                }
            } catch (e) {
                console.error("Error: ", e);
                setError("Could not load profile");
                 navigate("/loginPage");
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


    const toggleHelpType = (type) => {
        if (helpTypes.includes(type)) {
            setHelpTypes(helpTypes.filter((t) => t !== type));
        } else {
            setHelpTypes([...helpTypes, type]);
        }
        setSuccess(false);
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


    const userChanged = profile && JSON.stringify(profile) !== JSON.stringify(original);
    const typesChanged =
        [...helpTypes].sort().join(",") !== [...originalHelpTypes].sort().join(",");
    const isChanged = userChanged || typesChanged;
    const helpTypesValid = !isHumanitarian || helpTypes.length > 0;

    const saveProfile = async () => {
        if (usernameError) return;

        if (!helpTypesValid) {
            setError("Odaberite barem jednu vrstu pomoći.");
            return;
        }

        const profileDTO = {
            username: profile.username,
            email: profile.email,
            name: profile.name,
            surname: profile.surname,
            address: profile.address,
            phoneNum: profile.phoneNum,
        };


        const humanitarianDTO = {
            helpTypes: helpTypes,
        };

        try {
            if (userChanged) {
                await axios.patch("http://localhost:8081/user/update", profileDTO, { withCredentials: true });  //update profila
                setOriginal(profile);
                refreshUser();
            }
            if (isHumanitarian && typesChanged) {
                await axios.patch("http://localhost:8081/humanitarian/update", humanitarianDTO, { withCredentials: true });  //update organizacije
                setOriginalHelpTypes(helpTypes);
            }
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
        setHelpTypes(originalHelpTypes);
        setUsernameError(null);
        setError(null);
        setSuccess(false);
    };

    const changePassword = async () => {
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
        setPasswordError("Please fill in all password fields.");
        return;
    }

    if (newPassword.length < 8) {
        setPasswordError("New password must contain at least 8 characters.");
        return;
    }

    if (newPassword !== confirmPassword) {
        setPasswordError("New passwords do not match.");
        return;
    }

    if (currentPassword === newPassword) {
        setPasswordError("New password must be different from the current password.");
        return;
    }

    try {
        await axios.post(
            "http://localhost:8081/user/changepassword",
            {
                currentPassword: currentPassword,
                newPassword: newPassword
            },
            { withCredentials: true }
        );

        setPasswordSuccess("Password successfully changed!");

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

    } catch (e) {
        console.error("Error changing password:", e);

        if (e.response?.status === 400) {
            setPasswordError(
                e.response.data?.message || "Current password is incorrect or the new password is invalid."
            );
        } else {
            setPasswordError("Could not change password. Please try again.");
        }
    }
};

    const editReport = (id) => {
        navigate(`/reportPage/${id}/edit`);
    };

    const deleteReport = async (id) => {
        if (!window.confirm("Jeste li sigurni da želite obrisati prijavu?")) return;

        try {
            await axios.delete(`http://localhost:8081/report/delete/${id}`, { withCredentials: true });  //brisanje reporta po id
            setReports(reports.filter((r) => r.id !== id));
        } catch (e) {
            console.error("Error deleting report: ", e);
            setReportsError("Could not delete report");
        }
    };

    const deleteProfile = async () => {
        if (!window.confirm("Jeste li sigurni da želite obrisati profil?")) return;

        try {
            await axios.delete("http://localhost:8081/user/delete", { withCredentials: true });  //brisanje profila
            setUser(null);
            navigate("/homePage");
        } catch (e) {
            console.error("Error deleting profile: ", e);
            setError("Could not delete profile");
        }
    };

    const logOut = async () => {
        if (!window.confirm("Jeste li sigurni da se želite odjaviti?")) return;

        try {
            await axios.post("http://localhost:8081/user/logout", {}, { withCredentials: true });  //logout
            setUser(null);
            navigate("/loginPage");
        } catch (e) {
            console.error("Error logging out: ", e);
            setError("Could not log out");
        }
    };


    if (!profile) {
        return (
            <>
                <Header></Header>
                <div className="container mt-4">{error ? <p className="text-danger">{error}</p> : <p>Loading...</p>}</div>
            </>
        );
    }

    return (
        <>
        <Header></Header>
        <div className="container mt-4 mb-4">
            <h2 className="mb-4">Profile</h2>

            <div className="mb-3">
                <button className="btn btn-warning me-2 gumb" onClick={() => logOut()}>Log out</button>
                <button className="btn btn-danger gumb" onClick={() => deleteProfile()}>Delete Profile</button>
            </div>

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
                <label htmlFor="name" className="form-label">First Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    value={profile.name ?? ""}
                    onChange={handleChange} />
                </div>

                <div className="mb-3">
                <label htmlFor="surname" className="form-label">Last Name</label>
                <input
                    type="text"
                    id="surname"
                    name="surname"
                    className="form-control"
                    value={profile.surname ?? ""}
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
                <label htmlFor="phoneNum" className="form-label">Phone Number</label>
                <input
                    type="tel"
                    id="phoneNum"
                    name="phoneNum"
                    className="form-control"
                    value={profile.phoneNum ?? ""}
                    onChange={handleChange} />
                </div>


                {isHumanitarian && (
                    <div className="mb-3">
                        <label className="form-label">Vrste pomoći</label>
                        {Object.keys(HELP_TYPE_LABELS).map((type) => (
                            <div className="form-check" key={type}>
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id={type}
                                    checked={helpTypes.includes(type)}
                                    onChange={() => toggleHelpType(type)} />
                                <label htmlFor={type} className="form-check-label">
                                    {HELP_TYPE_LABELS[type]}
                                </label>
                            </div>
                        ))}
                    </div>
                )}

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

        <h4 className="mb-3">Change Password</h4>

        <div className="mb-3">
            <label htmlFor="currentPassword" className="form-label">
                Current Password
            </label>

            <input
                type="password"
                id="currentPassword"
                className="form-control"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="newPassword" className="form-label">
                New Password
            </label>

            <input
                type="password"
                id="newPassword"
                className="form-control"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">
                Confirm New Password
            </label>

            <input
                type="password"
                id="confirmPassword"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
        </div>

        {passwordError && (
            <p className="text-danger">{passwordError}</p>
        )}

        {passwordSuccess && (
            <p className="text-success">{passwordSuccess}</p>
        )}

        <button
            className="btn btn-primary"
            onClick={changePassword}
        >
            Change Password
        </button>

    </div>
</div>

            {isNormalUser && (
                <>
                <div className="card shadow-sm mt-4">
                    <div className="card-body">
                        <h4 className="mb-3">Moje prijave</h4>
                        {reportsError && <p className="text-danger">{reportsError}</p>}
                        <UserReportsTable data={reports} onEdit={editReport} onDelete={deleteReport} />
                    </div>
                </div>

                <div className="card shadow-sm mt-4">
                    <div className="card-body">
                        <h4 className="mb-3">Moji zahtjevi za pomoć</h4>
                        {requestsError && <p className="text-danger">{requestsError}</p>}
                        <UserRequestsTable data={requests} />
                    </div>
                </div>
                </>
            )}

        </div>
        </>
    );
}

export default ProfilePage;