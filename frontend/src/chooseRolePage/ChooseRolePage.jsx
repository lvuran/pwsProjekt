import React from 'react';
import './ChooseRolePage.css';
import { Link, useNavigate} from 'react-router-dom'
import axios from "axios";
import Header from '../header/Header'
function ChooseRole(){

    const navigate = useNavigate();
    const [role, setRole] = useState("ROLE_USER");

    const changeRole =  async ()  => {
        const roleDTO = { role: role };

        try {
            const response = await axios.patch(
                "http://localhost:8081/user/role/change",
                roleDTO,
                { withCredentials: true }
            );
            console.log(response);

            if(response.data.role === "ROLE_USER"){
                navigate('/userRegistrationPage');
            } else if(response.data.role === "ROLE_HUMANITARIAN"){
                navigate('/humanitarianRegistrationPage');
            }
        } catch (e) {
            console.error("Greška u postavljanju uloge: ", e);
        }
    }

    return (
        <>
        <Header></Header><div className="container mt-5 text-center">
            <h4 className="mb-4">Ja sam:</h4>

            <div className="d-flex justify-content-center gap-3 mb-4">
                <button
                    className={`btn ${role === "ROLE_USER" ? "btn-primary" : "btn-outline-primary"} d-flex align-items-center gap-2`}
                    onClick={() => setRole("ROLE_USER")}
                >
                    <FontAwesomeIcon icon={faGraduationCap} /> Korisnik
                </button>

                <button
                    className={`btn ${role === "ROLE_HUMANITARIAN" ? "btn-success" : "btn-outline-success"} d-flex align-items-center gap-2`}
                    onClick={() => setRole("ROLE_HUMANITARIAN")}
                >
                    <FontAwesomeIcon icon={faChalkboardTeacher} /> Humanitarna organizacija
                </button>
            </div>

            <button className="btn btn-dark px-4" onClick={changeRole}>
                Potvrdi
            </button>
        </div></>
    );
}

export default ChooseRole;
