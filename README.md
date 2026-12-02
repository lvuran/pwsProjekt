# pwsProjekt
Projekt iz Programiranja web servisa

# Pokretanje
Za pokretanje projekta potrebno je imati instalirane IntelliJ, SpringBoot, Postgres bazu podataka, pgAdmin4, te visual studio code.

Backend aplikacije rađen je u Springu te je u application properties potrebno promijeniti 
// JDBC URL za PostgreSQL
spring.datasource.url=   u port i naziv kreirane postgress baze
spring.datasource.username=   usera za pristup bazi
spring.datasource.password=   lozinku za pristup bazi

nakon toga kada se pokrene Project Application sve potrebne tablice se generiraju.

Za pokretanje frontenda potrebno je instalirati node modules i pokrenuti server naredbom npm run dev

# ULOGE
ADMIN - pregled logova, upravljanje korisnicima, upravljanje javnim novostima, odobravanje statusa humanitarne organizacije
HUMANITARNA ORGANIZACIJA - pregled, prihvaćanje ili odbijanje zahtjeva za dodjelu pomoci
UREDNIK - upravljanje kategorijama novosti, upravljanje vlastitim novostima
KORISNIK - pregled predanih zahtjeva, slanje i upravljanje vlastitim prijava
GOST - slanje prijave, pregled novosti, pregled prijava

# Vanjski servisi

Korišteni vanjski servisi su OpenStreetMap i TinyMCE. 
OpenStreetMap karta prikazuje se pomoću biblioteke Leaflet, a pločice karte preuzimaju se s OpenStreetMap poslužitelja. Za pretvorbu koordinata sa karte u adresu koristi se Nominatim API. On se poziva kada korisnik klikne na kartu, nakon ćega mu se šalju koordinate, a servis vraća ulicu i mjesto koji se automatski upisuju u formu. U slučaju da servis nije dostupan, karta se skloni te korisnik sam u formu upisuje potrebne podatke.
TinyMCE korišten je za rich text editor za unos formatiranog teksta. Editor se učitava preko CDN-a (Content Delivery Network) pomoću API ključa. U slučaju da za njega servis nije dostupan, rich text editor se zamjenjuje sa klasičnim text input unosom.

