import React from 'react';
import './ChooseRolePage.css';
import { Link } from 'react-router-dom'
import Header from '../header/Header'

function ChooseRolePage() {
    return(
        <>
        <Header />
        <div className="container d-flex flex-column align-items-center justify-content-center gap-3 min-vh-100">
            <div className='row' mb-4>
                <div className='col-md-12 text-center'>
                    <h3>Choose your role:</h3>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-12 text-center'>
                    <Link to="/userRegistrationPage">
                        <button type="button">
                            Personal registration
                        </button>
                    </Link>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-12 text-center'>
                    <Link to="/humanitarianRegistrationPage">
                        <button type="button">
                            Humanitarian registration
                        </button>
                    </Link>
                </div>
            </div>
        </div>
        </>
    )
}

export default ChooseRolePage;