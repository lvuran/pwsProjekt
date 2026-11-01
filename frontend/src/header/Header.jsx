import './Header.css';
import { useState } from 'react';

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
                <a href="#">Pregled katastrofa</a>
                <a href="#">Prijavi katastrofu</a>
                <a href="#">Humanitarna pomoć</a>
                <a href="#">Profil</a>
            </div>


            <span className="openButton" onClick={openNav}>&#9776;</span>

        </>
        

    );
}

export default Header