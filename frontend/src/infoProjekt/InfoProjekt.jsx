import Header from "../header/Header";

function InfoProjekt() {
    return (
        <>
        <Header />
        <div className="container mt-4 text-left">
            <h1>Informacije o projektu</h1>
            <p>Ova web aplikacija je razvijena u sklopu projekta za predmet Napredne tehnike projektiranja web servisa (open source, php). Cilj aplikacije je omogućiti korisnicima prijavu i pregled katastrofa, te pružiti informacije i zahtjev humanitarne pomoći.</p>
            <p>Baza podataka: PostgreSQL</p>
            <p>Backend: SpringBoot</p>
            <p>Frontend: React</p>
            <p>Vanjski API: Nominatim (OpenStreetMap)</p>
            <p>Role: gost, korisnik, urednik, administrator</p>
            <p>Autori: Lejla Vuran (backend), Stela Đak (frontend)</p>

        </div>
        </>
    );
}

export default InfoProjekt;