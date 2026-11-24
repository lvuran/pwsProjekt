import './Header.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header(){

    const [isOpen, setIsOpen] = useState(false);

    const { user, hasRole } = useAuth();

    function openNav() {
        setIsOpen(true);
    }

    function closeNav() {
        setIsOpen(false);
    }

    return(
        <>
            <nav id="mySidenav" className={`sidenav ${isOpen ? "open" : ""}`} onClick={closeNav}>
                <a href="#" className="closeButton" onClick={(e) => e.preventDefault()}>&times;</a>
                <Link to="/homePage">Pregled katastrofa</Link>
                <Link to="/notifications">Obavijesti</Link>
                {hasRole("ROLE_USER") &&<Link to="/reportPage">Prijavi katastrofu</Link>}
                <Link to="/organizationsPage">Humanitarna pomoć</Link>
                <Link to="/profilePage">Profil</Link>
                <Link to="/homePage/editor">Urednik</Link>
                <Link to="/homePage/organization">Organizacija</Link>
                {!user && <Link to="/loginPage">Prijava</Link>}
            </nav>

            <span className="openButton" onClick={openNav}>&#9776;</span>
        </>
    );
}

export default Header