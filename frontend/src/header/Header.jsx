import './Header.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header(){

    const [isOpen, setIsOpen] = useState(false);

    const { user, hasRole, isApprovedHumanitarian  } = useAuth();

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
                {hasRole("ROLE_USER") &&<Link to="/organizationsPage">Humanitarna pomoć</Link>}
                {hasRole("ROLE_EDITOR") &&<Link to="/homePage/editor">Urednik</Link>}
                {isApprovedHumanitarian &&<Link to="/homePage/organization">Organizacija</Link>}
                {hasRole("ROLE_ADMIN") &&<Link to="/homePage/admin">Zahtjevi</Link>}
                {hasRole("ROLE_ADMIN") &&<Link to="/userCreation">Kreiranje korisnika</Link>}
                {hasRole("ROLE_ADMIN") &&<Link to="/userControl">Kontrola korisnika</Link>}
                {hasRole("ROLE_ADMIN") && <Link to="/notificationControl">Kontrola obavijesti</Link>}
                {hasRole("ROLE_ADMIN") &&<Link to="/logs">Logovi</Link>}
                {user && <Link to="/profilePage">Profil</Link>}
                {!user && <Link to="/loginPage">Prijava</Link>}
                <Link to="/information">O projektu</Link>
            </nav>

            <span className="openButton" onClick={openNav}>&#9776;</span>
        </>
    );
}

export default Header