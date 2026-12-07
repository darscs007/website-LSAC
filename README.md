# Vlog IT - proba tehnica

Am dezvoltat aceasta aplicatie web pornind de la designul si functionalitatile cerute.

## Functionalitati implementate

- crearea unui cont si autentificarea utilizatorilor;
- profil cu vlogurile utilizatorului;
- incarcarea videoclipurilor cu titlu, descriere si taguri;
- editarea si stergerea vlogurilor proprii;
- interfata realizata cu React si CSS.

## Tehnologii folosite

- React pentru interfata web si gestionarea componentelor;
- Vite pentru serverul de dezvoltare si construirea frontendului;
- JavaScript si CSS;
- Node.js si Express pentru API-ul backendului;
- MongoDB si Mongoose pentru stocarea utilizatorilor si a datelor vlogurilor;
- Multer pentru incarcarea fisierelor video;
- CORS pentru accesul frontendului la API in dezvoltare;
- `node:crypto` (`scrypt`) pentru hash-uirea parolelor.

## Detalii de implementare

Frontendul si backendul se afla in directoare separate: `frontend/` si `backend/`. In React, `App.jsx` controleaza pagina afisata si starea utilizatorului autentificat. Paginile pentru autentificare, profil si publicarea vlogurilor sunt componente separate.

Backendul expune un API Express pe portul `6969`. Datele utilizatorilor si ale vlogurilor sunt pastrate in MongoDB, in baza de date `vlogit`. Parolele sunt salvate ca hash cu salt, iar API-ul returneaza datele publice ale utilizatorului fara parola. Videoclipurile sunt validate ca fisiere video, salvate local in `backend/uploads/` cu nume generate aleatoriu si servite prin ruta `/uploads`.

Rutele principale sunt:

- `GET /health` -> verifica serverul si conexiunea la baza de date
- `POST /user-post` -> creeaza un cont
- `POST /user-login` -> autentifica un utilizator
- `GET /vlogs` -> returneaza vlogurile, de la cele mai noi
- `GET /user-vlogs/:userId` -> returneaza vlogurile unui utilizator
- `POST /vlog-post` -> incarca un videoclip si creeaza un vlog
- `PUT /vlog-edit/:vlogId` -> modifica datele unui vlog
- `DELETE /vlog-delete/:vlogId` -> sterge vlogul si fisierul video

## Rulare locala

pentru rulare e nevoie de Node.js, npm si MongoDB pornit local, cu acces la `mongodb://127.0.0.1:27017`.

Intr-un terminal, porneste backendul:
```bash
cd backend
npm install
npm run dev
```
Intr-un al doilea terminal, porneste frontendul:
```bash
cd frontend
npm install
npm run dev
```
Deschide adresa locala afisata de Vite in terminal. Frontendul foloseste API-ul de la `http://localhost:6969`.

## Experienta mea 

Lucrand la proiect, am avut ocazia de a invata noi concepte despre dezvoltarea unei aplicatii web, dar si ce provocari intervin mai ales la securizarea accesului utilizatorilor si gestionarea bazelor de date in care se stocheaza si fata de care se analizeaza date. Mi s-au parut foarte folositoare cele doua workshopuri la care am participat care mi-au facut o buna idee despre cum si de unde sa incep dezvoltarea unui site, lucru pe care l-am facut pentru prima data. Incercand sa echilibrez facultatea cu activitatile extra, am reusit sa-mi aloc intervale de timp in care sa muncesc pentru site si a fost o experienta placuta. De asemenea, Ana, mentora noastra, a fost mereu alaturi de noi, ne-a ajutat si ne-a incurajat sa lucram la site. In principiu frontendul a fost mai distractiv, dar si backendul, desi mai greu, poate fi foarte interesant :)

## Provocari

O provocare a fost redarea vlogurilor dupa postare. Am salvat videoclipurile in `backend/uploads/`, le-am trimis cu `FormData` si Multer, iar in MongoDB am pastrat calea catre fiecare fisier. A trebuit sa conectez acesti pasi si sa folosesc calea pentru playerul video din profil. Asa am invatat cum se leaga stocarea unui fisier de redarea lui in aplicatie


