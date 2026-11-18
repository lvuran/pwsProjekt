import './Header.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Header(){

    const [isOpen, setIsOpen] = useState(false);
    function openNav() {
        setIsOpen(true);
    }

    function closeNav() {
        setIsOpen(false);
    }

    return(
        <>

            <div id="mySidenav" className="sidenav" style={{ width: isOpen ? "350px" : "0" }}>
                <a href="#" className="closeButton" onClick={closeNav}>&times;</a>
                <Link to="/homePage">Pregled katastrofa</Link>
                <Link to="/loginPage">Prijavi katastrofu</Link>
                <Link to="/loginPage">Humanitarna pomoć</Link>
                <Link to="/loginPage">Profil</Link>
            </div>


            <span className="openButton" onClick={openNav}>&#9776;</span>

        </>
        

    );
}

export default Header