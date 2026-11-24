import React, { useState }  from 'react';
import './ChooseRolePage.css';
import { Link, useNavigate} from 'react-router-dom'
import axios from "axios";
import Header from '../header/Header'
function ChooseRole(){

    const navigate = useNavigate();

    return (
        <>
        <Header></Header><div className="container mt-5 text-center">
            <h4 className="mb-4">Ja sam:</h4>

            <div className="d-flex justify-content-center gap-3 mb-4">
                <button
                    className='btn d-flex align-items-center gap-2'
                    onClick={() => navigate('/userRegistrationPage')}
                >
                Korisnik
                </button>

                <button
                    className='btn d-flex align-items-center gap-2'
                    onClick={() => navigate('/humanitarianRegistrationPage')}
                >
                Humanitarna organizacija
                </button>
            </div>

        </div></>
    );
}

export default ChooseRole;
