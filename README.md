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

Za dodjelu administratorske ovlasti potrebno je u bazi promijeniti role u ROLE_ADMIN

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


# REST API dokumentacija
1. Općenito
API je implementiran korištenjem Spring Boot okvira te omogućuje komunikaciju između klijentske aplikacije i poslužitelja putem REST arhitekture.

Podržane su operacije upravljanja korisnicima, humanitarnim korisnicima, obavijestima, prijavama, zahtjevima za pomoć i zapisima aktivnosti.

Osnovni URL:
http://localhost:8081


Format podataka: JSON (application/json)

Autorizacija: Spring Security s korisničkim ulogama.
Korisničke uloge
Uloga	Opis
ROLE_USER	Standardni registrirani korisnik
ROLE_HUMANITARIAN	Humanitarna organizacija
ROLE_EDITOR	Urednik
ROLE_ADMIN	Administrator sustava

Endpointi označeni određenom ulogom dostupni su samo autentificiranim korisnicima s odgovarajućim ovlastima.
2. AppUserController – Upravljanje korisnicima
Osnovna putanja: /user

Kontroler omogućuje registraciju i prijavu korisnika, upravljanje korisničkim profilima, provjeru dostupnosti korisničkog imena i e-mail adrese, promjenu lozinke te brisanje korisničkih računa.
2.1. Registracija korisnika
POST
 /user/register

Registrira novog standardnog korisnika u sustav.

Ulazni parametri:

JSON objekt tipa RegistrationDTO.
{
  "user": {
    "id": null,
    "name": "Ivan",
    "surname": "Horvat",
    "email": "ivan.horvat@example.com",
    "username": "ivan123",
    "role": "ROLE_USER",
    "address": "Ilica 10, Zagreb",
    "birthdate": "2000-05-15",
    "phoneNum": "+385991234567"
  },
  "password": {
    "password": "Lozinka123!"
  }
}

Odgovor:

- 200 OK – vraća Boolean vrijednost koja označava uspješnost registracije.
2.2. Registracija urednika
POST
 /user/register/editor

Registrira novog urednika sustava.

Potrebna uloga: ROLE_ADMIN

Ulazni parametri: RegistrationDTO
- user – podaci o korisniku.
- password – lozinka korisnika.
Odgovor:

- 200 OK – Boolean vrijednost koja označava uspješnost registracije.
2.3. Registracija humanitarnog korisnika
POST
 /user/register/humanitarian

Omogućuje registraciju korisnika koji želi obavljati humanitarne aktivnosti.


Ulazni parametri: RegistrationDTO

{
  "user": {
    "id": null,
    "name": "Ivan",
    "surname": "Horvat",
    "email": "ivan.horvat@example.com",
    "username": "ivan123",
    "role": "ROLE_USER",
    "address": "Ilica 10, Zagreb",
    "birthdate": "2000-05-15",
    "phoneNum": "+385991234567"
  },
  "password": {
    "password": "Lozinka123!"
  },
  "helpTypes": [
    "HELP_FOOD",
    "HELP_MEDICAL"
  ]
}

- user – podaci o korisniku.
- password – lozinka.
- helpTypes – vrste pomoći za koje je korisnik zainteresiran.
Odgovor:

- 200 OK – Boolean vrijednost uspješnosti registracije.
2.4. Registracija administratora
POST
 /user/register/admin

2.5. Odjava korisnika
POST
 /user/logout

Odjavljuje trenutno autentificiranog korisnika iz sustava. Za odjavu se koristi SecurityContextLogoutHandler, koji uklanja autentifikacijski kontekst.

Ulazni parametri: HTTP zahtjev i odgovor.

Odgovor:

- Metoda ne vraća tijelo odgovora (void).
2.6. Ažuriranje korisničkih podataka
PATCH
 /user/update

Omogućuje ažuriranje podataka trenutno prijavljenog korisnika.

Ulazni parametri:

{
  "id": null,
  "name": "Ivan",
  "surname": "Horvat",
  "email": "ivan.horvat@example.com",
  "username": "ivan123",
  "role": "ROLE_USER",
  "address": "Ilica 10, Zagreb",
  "birthdate": "2000-05-15",
  "phoneNum": "+385991234567"
}
- AppUserDTO – novi ili izmijenjeni korisnički podaci.
- Principal – identitet trenutno prijavljenog korisnika.
Odgovor:

- 200 OK – Boolean vrijednost uspješnosti ažuriranja.
2.7. Dohvat trenutno prijavljenog korisnika
GET
 /user/me

Vraća podatke trenutno autentificiranog korisnika.

Ulazni parametri: Principal

Odgovor:
- 200 OK – objekt AppUserDTO.
- 401 Unauthorized – korisnik nije autentificiran.
2.8. Dohvat svih korisnika
GET
 /user/all

Vraća popis svih registriranih korisnika u sustavu.

Potrebna uloga: ROLE_ADMIN

Odgovor:

- 200 OK – lista objekata AppUserDTO.
2.9. Provjera dostupnosti korisničkog imena
POST
 /user/username-available/{username}

Provjerava je li zadano korisničko ime dostupno za registraciju.

Parametri putanje:
Parametar	Tip	Opis
username	String	Korisničko ime koje se provjerava

Primjer zahtjeva:
POST /user/username-available/korisnik123


Odgovor:

- 200 OK – Boolean vrijednost koja označava rezultat provjere.
2.10. Provjera dostupnosti e-mail adrese
POST
 /user/email-available/{email}

Provjerava je li zadana e-mail adresa dostupna za registraciju.

Parametri putanje:
Parametar	Tip	Opis
email	String	E-mail adresa koja se provjerava

Odgovor:

- 200 OK – Boolean vrijednost koja označava rezultat provjere.
2.11. Brisanje vlastitog korisničkog računa
DELETE
 /user/delete

Briše korisnički račun trenutno prijavljenog korisnika.

Ulazni parametri: Principal

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
2.12. Administratorsko brisanje korisnika
DELETE
 /user/delete/{id}

Omogućuje administratoru brisanje korisničkog računa na temelju njegovog identifikatora.

Potrebna uloga: ROLE_ADMIN

Parametri putanje:
Parametar	Tip	Opis
id	Long	Jedinstveni identifikator korisnika

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
2.13. Promjena korisničke uloge
PATCH
 /user/{id}/role

Omogućuje administratoru promjenu korisničke uloge.

Potrebna uloga: ROLE_ADMIN

Parametri putanje:
Parametar	Tip	Opis
id	Long	Identifikator korisnika

Ulazni JSON: RoleDTO
{
  "role": "ROLE_EDITOR"
}


Odgovor:

- 200 OK – Boolean vrijednost uspješnosti promjene uloge.
2.14. Promjena lozinke
POST
 /user/changepassword

Omogućuje autentificiranom korisniku promjenu vlastite lozinke.

Dozvoljene uloge:
- ROLE_USER
- ROLE_HUMANITARIAN
- ROLE_EDITOR
- ROLE_ADMIN
Ulazni parametri: ChangePasswordDTO
{
  "currentPassword": "StaraLozinka123!",
  "newPassword": "NovaLozinka456!"
}

Sadrži podatke potrebne za promjenu lozinke.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti promjene lozinke.

3. HumanitarianController – Upravljanje humanitarnim korisnicima
Osnovna putanja: /humanitarian

Kontroler omogućuje pregled humanitarnih korisnika, upravljanje njihovim statusima te prihvaćanje i odbijanje zahtjeva za pomoć dodijeljenih humanitarnim korisnicima.
3.1. Dohvat svih humanitarnih korisnika
GET
 /humanitarian/all

Dohvaća popis svih humanitarnih korisnika u sustavu.

Odgovor:

- 200 OK – lista objekata HumanitarianDTO.
3.2. Prihvaćanje zahtjeva za pomoć
PATCH
 /humanitarian/accept/{id}

Omogućuje prihvaćanje zahtjeva za pomoć na temelju njegovog identifikatora.

Dozvoljene uloge: ROLE_ADMIN, ROLE_HUMANITARIAN

Parametri putanje:
Parametar	Tip	Opis
id	Long	Identifikator zahtjeva

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti prihvaćanja zahtjeva.
3.3. Odbijanje zahtjeva za pomoć
PATCH
 /humanitarian/reject/{id}

Omogućuje odbijanje zahtjeva za pomoć.

Dozvoljene uloge: ROLE_ADMIN, ROLE_HUMANITARIAN

Parametri putanje: id – identifikator zahtjeva.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti odbijanja zahtjeva.
3.4. Dohvat humanitarnog korisnika prema ID-u
GET
 /humanitarian/{id}

Dohvaća podatke o određenom humanitarnom korisniku.

Parametri putanje: id – identifikator humanitarnog korisnika.

Odgovor:

- 200 OK – objekt HumanitarianDTO.
3.5. Dohvat prihvaćenih zahtjeva humanitarnog korisnika
GET
 /humanitarian/accepted

Vraća sve zahtjeve koje je prihvatio trenutno prijavljeni humanitarni korisnik.

Potrebna uloga: ROLE_HUMANITARIAN

Ulazni parametri: Principal

Odgovor:

- 200 OK – lista objekata RequestDTO.
3.6. Dohvat dolaznih zahtjeva humanitarnog korisnika
GET
 /humanitarian/incoming

Dohvaća zahtjeve koji su dodijeljeni trenutno prijavljenom humanitarnom korisniku i čekaju njegovu obradu.

Potrebna uloga: ROLE_HUMANITARIAN

Odgovor:

- 200 OK – lista objekata RequestDTO.
3.7. Administratorsko prihvaćanje humanitarnog korisnika
PATCH
 /humanitarian/status/accept/{id}

Omogućuje administratoru prihvaćanje registracije humanitarnog korisnika.

Potrebna uloga: ROLE_ADMIN

Parametri putanje: id – identifikator humanitarnog korisnika.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti operacije.
3.8. Administratorsko odbijanje humanitarnog korisnika
PATCH
 /humanitarian/status/reject/{id}

Omogućuje administratoru odbijanje registracije humanitarnog korisnika.

Potrebna uloga: ROLE_ADMIN

Parametri putanje: id – identifikator humanitarnog korisnika.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti operacije.
3.9. Dohvat novih humanitarnih korisnika
GET
 /humanitarian/status/new

Vraća popis humanitarnih korisnika čiji zahtjevi za registraciju još nisu obrađeni.

Potrebna uloga: ROLE_ADMIN

Odgovor:

- 200 OK – lista objekata HumanitarianDTO.

4. LogsController – Evidencija aktivnosti
Osnovna putanja: /logs

Kontroler omogućuje administratorima pregled zapisa aktivnosti u sustavu. Zapisi se dohvaćaju u obliku stranica, a sortirani su prema vremenu nastanka silazno, odnosno od najnovijih prema najstarijima.
4.1. Dohvat svih zapisa aktivnosti
GET
 /logs/all

Dohvaća zapise aktivnosti uz podršku paginacije.

Potrebna uloga: ROLE_ADMIN

Parametri upita:
Parametar	Tip	Zadana vrijednost	Opis
page	int	0	Broj stranice
size	int	20	Broj zapisa po stranici

Primjer zahtjeva:
GET /logs/all?page=0&size=20


Odgovor:

- 200 OK – objekt Page<AppLog>.

Odgovor sadrži podatke o zapisima te informacije o paginaciji, primjerice:
- sadržaj stranice (content)
- broj stranice (number)
- veličinu stranice (size)
- ukupan broj elemenata (totalElements)
- ukupan broj stranica (totalPages)
- informaciju o postojanju sljedeće stranice.

5. NotificationController – Upravljanje obavijestima
Osnovna putanja: /notification

Kontroler omogućuje kreiranje, uređivanje, dohvat i brisanje obavijesti. Također omogućuje upravljanje kategorijama obavijesti i pripadajućim slikama.
5.1. Kreiranje obavijesti
POST
 /notification/create

Omogućuje uredniku kreiranje nove obavijesti. Identitet urednika dohvaća se iz objekta Principal.

Potrebna uloga: ROLE_EDITOR

Ulazni parametri: NotificationDTO
{
  "id": 1,
  "title": "Potrebna pomoć",
  "description": "Potrebna je pomoć oko dostave hrane.",
  "userId": 10,
  "userName": "Ivan Horvat",
  "imagePath": "/images/notification.jpg",
  "type": "REQUEST",
  "category": "FOOD",
  "state": "UNREAD",
  "time": "2026-12-02T14:30:00"
}

Odgovor:

- 200 OK – identifikator novokreirane obavijesti (Long).
5.2. Dohvat obavijesti prema ID-u
GET
 /notification/{id}

Dohvaća detalje određene obavijesti.

Parametri putanje: id – identifikator obavijesti.

Odgovor:

- 200 OK – objekt NotificationDTO.
5.3. Uređivanje obavijesti
PATCH
 /notification/edit

Omogućuje uredniku ažuriranje postojeće obavijesti.

Potrebna uloga: ROLE_EDITOR

Ulazni parametri: NotificationDTO

Odgovor:

- 200 OK – identifikator ažurirane obavijesti (Long).
5.4. Deaktivacija obavijesti
PATCH
 /notification/deactivate/{id}

Deaktivira određenu obavijest bez njezina fizičkog brisanja.

Potrebna uloga: ROLE_EDITOR

Parametri putanje: id – identifikator obavijesti.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti deaktivacije.
5.5. Brisanje obavijesti
DELETE
 /notification/delete/{id}

Briše obavijest na temelju njezina identifikatora.

Potrebna uloga: ROLE_EDITOR

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
5.6. Dohvat svih obavijesti
GET
 /notification/all

Dohvaća popis svih obavijesti.

Odgovor:

- 200 OK – lista objekata NotificationDTO.
5.7. Ažuriranje obavijesti
PATCH
 /notification/update

Omogućuje uredniku ažuriranje podataka postojeće obavijesti.

Potrebna uloga: ROLE_EDITOR

Ulazni parametri: NotificationDTO

Odgovor:

- 200 OK – identifikator ažurirane obavijesti (Long).

Napomena: Endpoint /notification/edit i endpoint /notification/update pozivaju istu servisnu metodu updateNotification, pa prema priloženom kodu imaju jednaku funkcionalnost.
5.8. Dohvat obavijesti prema korisniku
GET
 /notification/user

Dohvaća sve obavijesti povezane s trenutno prijavljenim korisnikom.

Potrebna uloga: ROLE_EDITOR

Ulazni parametri: Principal

Odgovor:

- 200 OK – lista objekata NotificationDTO.
5.9. Dohvat kategorija obavijesti
GET
 /notification/category

Dohvaća popis svih dostupnih kategorija obavijesti.

Odgovor:

- 200 OK – lista objekata NotificationCategory.
5.10. Kreiranje kategorije
POST
 /notification/category/create/{name}

Omogućuje uredniku dodavanje nove kategorije obavijesti.

Potrebna uloga: ROLE_EDITOR

Parametri putanje:
Parametar	Tip	Opis
name	String	Naziv nove kategorije

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti kreiranja.
5.11. Brisanje kategorije
DELETE
 /notification/category/delete/{name}

Omogućuje uredniku brisanje kategorije obavijesti.

Potrebna uloga: ROLE_EDITOR

Parametri putanje: name – naziv kategorije.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
5.12. Dodavanje slike obavijesti
POST
 /notification/{notificationId}/image

Dodaje sliku određenoj obavijesti.

Potrebna uloga: ROLE_EDITOR

Parametri putanje:
Parametar	Tip	Opis
notificationId	Long	Identifikator obavijesti

Parametri zahtjeva:
Parametar	Tip	Opis
file	MultipartFile	Datoteka slike

Format zahtjeva: multipart/form-data

Odgovor:

- 200 OK – String vrijednost koju vraća servis, primjerice putanja ili naziv slike.
5.13. Ažuriranje slike obavijesti
PUT
 /notification/{notificationId}/image

Zamjenjuje postojeću sliku obavijesti novom slikom.

Potrebna uloga: ROLE_EDITOR

Parametri: notificationId – identifikator obavijesti, file – nova slikovna datoteka.

Format zahtjeva: multipart/form-data

Odgovor:

- 200 OK – String vrijednost rezultata operacije.
5.14. Brisanje slike obavijesti
DELETE
 /notification/{notificationId}/image

Briše sliku povezanu s određenom obavijesti.

Potrebna uloga: ROLE_EDITOR

Parametri putanje: notificationId – identifikator obavijesti.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
5.15. Dohvat slike
GET
 /notification/images/{fileName}

Dohvaća slikovnu datoteku prema nazivu datoteke. Slika se učitava iz direktorija definiranog konfiguracijskom vrijednošću image.directory.

Parametri putanje:
Parametar	Tip	Opis
fileName	String	Naziv slikovne datoteke

Odgovor:
- 200 OK – sadržaj slikovne datoteke.
- 404 Not Found – datoteka ne postoji ili nije čitljiva.
Vrsta sadržaja određuje se automatski pomoću MediaTypeFactory, a ako je nije moguće odrediti, koristi se application/octet-stream.

6. ReportController – Upravljanje prijavama
Osnovna putanja: /report

Kontroler omogućuje kreiranje, pregled, uređivanje, deaktivaciju i brisanje prijava. Prijave mogu kreirati i neprijavljeni korisnici, odnosno gosti.
6.1. Kreiranje prijave
POST
 /report/create

Omogućuje kreiranje nove prijave.

Ako je korisnik autentificiran, prijava se povezuje s njegovim korisničkim računom. Ako nije autentificiran, poziva se metoda guestReport, koja omogućuje kreiranje prijave bez korisničkog računa.

Ulazni parametri: ReportDTO
{
  "id": 1,
  "type": "TYPE_POPLAVA",
  "place": "Trg bana Josipa Jelačića, Zagreb",
  "description": "Prijavljena je opasnost na navedenoj lokaciji.",
  "posted": null,
  "active": null,
  "userId": 10,
  "address": "Trg bana Josipa Jelačića 1, Zagreb",
  "x": 45.8131,
  "y": 15.9775
}

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti kreiranja.
6.2. Dohvat prijave prema ID-u
GET
 /report/{id}

Dohvaća detalje određene prijave.

Parametri putanje: id – identifikator prijave.

Odgovor:

- 200 OK – objekt ReportDTO.
6.3. Ažuriranje prijave
PATCH
 /report/update

Omogućuje ažuriranje postojeće prijave.

Potrebna uloga: ROLE_USER

Ulazni parametri: ReportDTO

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti ažuriranja.
6.4. Brisanje prijave
DELETE
 /report/delete/{id}

Briše određenu prijavu prema njezinu identifikatoru.

Potrebna uloga: ROLE_USER

Parametri putanje: id – identifikator prijave.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
6.5. Deaktivacija prijave
PATCH
 /report/deactivate/{id}

Omogućuje deaktivaciju prijave bez njezina fizičkog brisanja.

Parametri putanje: id – identifikator prijave.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti deaktivacije.
6.6. Dohvat svih prijava
GET
 /report/all

Dohvaća popis svih prijava u sustavu.

Odgovor:

- 200 OK – lista objekata ReportDTO.
6.7. Dohvat prijava prijavljenog korisnika
GET
 /report/user

Dohvaća sve prijave koje pripadaju trenutno prijavljenom korisniku.

Potrebna uloga: ROLE_USER

Ulazni parametri: Principal

Odgovor:

- 200 OK – lista objekata ReportDTO.

7. RequestController – Upravljanje zahtjevima za pomoć
Osnovna putanja: /request

Kontroler omogućuje korisnicima kreiranje zahtjeva za pomoć, njihovo uređivanje, brisanje i deaktivaciju. Također omogućuje pregled zahtjeva prema korisniku, vrsti pomoći ili pregled svih zahtjeva u sustavu.
7.1. Kreiranje zahtjeva za pomoć
POST
 /request/create

Omogućuje registriranom korisniku kreiranje novog zahtjeva za pomoć.

Potrebna uloga: ROLE_USER

Ulazni parametri: RequestDTO

Odgovor:
- 200 OK – Boolean vrijednost uspješnosti kreiranja.
- 401 Unauthorized – korisnik nije autentificiran.
7.2. Dohvat zahtjeva prema ID-u
GET
 /request/{id}

Dohvaća detalje određenog zahtjeva za pomoć.

Dozvoljene uloge: ROLE_USER, ROLE_HUMANITARIAN

Parametri putanje: id – identifikator zahtjeva.

Odgovor:

- 200 OK – objekt RequestDTO.
7.3. Ažuriranje zahtjeva
PATCH
 /request/update

Omogućuje izmjenu podataka postojećeg zahtjeva za pomoć.

Dozvoljene uloge: ROLE_USER, ROLE_HUMANITARIAN

Ulazni parametri: RequestDTO

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti ažuriranja.
7.4. Brisanje zahtjeva
DELETE
 /request/delete/{id}

Briše određeni zahtjev za pomoć.

Dozvoljene uloge: ROLE_USER, ROLE_HUMANITARIAN

Parametri putanje: id – identifikator zahtjeva.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti brisanja.
7.5. Deaktivacija zahtjeva
PATCH
 /request/deactivate/{id}

Omogućuje deaktivaciju određenog zahtjeva bez fizičkog brisanja iz baze podataka.

Dozvoljene uloge: ROLE_USER, ROLE_HUMANITARIAN

Parametri putanje: id – identifikator zahtjeva.

Odgovor:

- 200 OK – Boolean vrijednost uspješnosti deaktivacije.
7.6. Dohvat zahtjeva prema korisniku
GET
 /request/user

Dohvaća sve zahtjeve koje je kreirao trenutno prijavljeni korisnik.

Dozvoljene uloge: ROLE_USER, ROLE_HUMANITARIAN

Ulazni parametri: Principal

Odgovor:

- 200 OK – lista objekata RequestDTO.
7.7. Dohvat zahtjeva prema vrsti pomoći
GET
 /request/type

Dohvaća zahtjeve koji pripadaju određenoj vrsti pomoći.

Ulazni parametri:

JSON objekt tipa HelpType u tijelu zahtjeva.

Primjer zahtjeva:
GET /request/type
Content-Type: application/json


Primjer vrijednosti, ako je HelpType enumeracija:
"HELP_FOOD"


Odgovor:

- 200 OK – lista objekata RequestDTO.

Napomena: Točne vrijednosti enumeracije HelpType ovise o definiciji enum klase. Korištenje GET zahtjeva s tijelom nije uobičajena REST praksa; preporučuje se razmotriti korištenje parametra upita.
7.8. Dohvat svih zahtjeva
GET
 /request/all

Dohvaća sve zahtjeve za pomoć evidentirane u sustavu.

Odgovor:

- 200 OK – lista objekata RequestDTO.

8. Pregled svih API endpointa
Sljedeća tablica služi kao brzi pregled svih implementiranih endpointa.
Kontroler	HTTP metoda	Endpoint
User	POST	/user/register
User	POST	/user/register/editor
User	POST	/user/register/humanitarian
User	POST	/user/logout
User	PATCH	/user/update
User	GET	/user/me
User	GET	/user/all
User	POST	/user/username-available/{username}
User	POST	/user/email-available/{email}
User	DELETE	/user/delete
User	DELETE	/user/delete/{id}
User	PATCH	/user/{id}/role
User	POST	/user/changepassword
Humanitarian	GET	/humanitarian/all
Humanitarian	PATCH	/humanitarian/accept/{id}
Humanitarian	PATCH	/humanitarian/reject/{id}
Humanitarian	GET	/humanitarian/{id}
Humanitarian	GET	/humanitarian/accepted
Humanitarian	GET	/humanitarian/incoming
Humanitarian	PATCH	/humanitarian/status/accept/{id}
Humanitarian	PATCH	/humanitarian/status/reject/{id}
Humanitarian	GET	/humanitarian/status/new
Logs	GET	/logs/all
Notification	POST	/notification/create
Notification	GET	/notification/{id}
Notification	PATCH	/notification/edit
Notification	PATCH	/notification/deactivate/{id}
Notification	DELETE	/notification/delete/{id}
Notification	GET	/notification/all
Notification	PATCH	/notification/update
Notification	GET	/notification/user
Notification	GET	/notification/category
Notification	POST	/notification/category/create/{name}
Notification	DELETE	/notification/category/delete/{name}
Notification	POST	/notification/{notificationId}/image
Notification	PUT	/notification/{notificationId}/image
Notification	DELETE	/notification/{notificationId}/image
Notification	GET	/notification/images/{fileName}
Report	POST	/report/create
Report	GET	/report/{id}
Report	PATCH	/report/update
Report	DELETE	/report/delete/{id}
Report	PATCH	/report/deactivate/{id}
Report	GET	/report/all
Report	GET	/report/user
Request	POST	/request/create
Request	GET	/request/{id}
Request	PATCH	/request/update
Request	DELETE	/request/delete/{id}
Request	PATCH	/request/deactivate/{id}
Request	GET	/request/user
Request	GET	/request/type
Request	GET	/request/all

Ukupno: 54 endpointa
9. HTTP statusni kodovi
API koristi HTTP statusne kodove za označavanje rezultata obrade zahtjeva.
Statusni kod	Naziv	Opis
200	OK	Zahtjev je uspješno obrađen.
401	Unauthorized	Korisnik nije autentificiran ili nema odgovarajuću autentifikaciju.
404	Not Found	Traženi resurs nije pronađen ili nije dostupan.

Napomena: U dostavljenim kontrolerima većina metoda vraća 200 OK neovisno o tome je li poslovna operacija uspjela. Uspješnost operacije tada se određuje prema Boolean vrijednosti u tijelu odgovora. Status 404 izričito je implementiran kod dohvaćanja slikovnih datoteka. Ostali statusni kodovi, poput 403 Forbidden, 400 Bad Request i 500 Internal Server Error, mogu se pojaviti ovisno o Spring Security konfiguraciji, validaciji i obradi iznimaka, ali nisu izravno definirani u prikazanim metodama.
10. Sigurnost i autorizacija
Za kontrolu pristupa API koristi Spring Security i anotaciju @Secured.

Autorizacija se provodi na temelju korisničkih uloga. Određene operacije dostupne su samo administratorima, urednicima ili humanitarnim korisnicima.

Identitet trenutno prijavljenog korisnika dohvaća se pomoću objekta Principal, čime se omogućuje povezivanje operacija s konkretnim korisničkim računom.

Autentifikacijski kontekst koristi se i prilikom odjave korisnika, kada se poziva SecurityContextLogoutHandler.

12. Zaključak
Implementirani REST API omogućuje upravljanje korisničkim računima, humanitarnim korisnicima, obavijestima, prijavama, zahtjevima za pomoć i zapisima aktivnosti. Funkcionalnosti su organizirane u zasebne kontrolere, čime je postignuta modularnost i jasna podjela odgovornosti unutar aplikacije.

Korištenjem Spring Boot okvira i Spring Security mehanizama omogućena je kontrola pristupa pojedinim funkcionalnostima na temelju korisničkih uloga. API koristi JSON format za razmjenu podataka, dok se slikovne datoteke prenose putem multipart/form-data formata.
