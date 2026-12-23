# Zafar Berkovac — Developer Portfolio

Portfolio web aplikacija izrađena za 3. seminarski rad iz predmeta **Softversko inženjerstvo**.

- **Učenik:** Zafar Berkovac
- **Razred:** IV-2
- **Profesor:** Admir Demir
- **Tehnologije:** HTML5, CSS3, Vanilla JavaScript, Firebase Authentication

## Funkcionalnosti

- Google prijava putem Firebase Authentication.
- Prikaz imena, email adrese i profilne fotografije prijavljenog korisnika.
- Privatna sekcija s projektima koja se prikazuje samo nakon prijave.
- Odjava korisnika.
- Responzivan dizajn za mobilne uređaje i računare.

## Pokretanje projekta

1. Preuzmi ili kloniraj repozitorij.
2. Otvori [Firebase Console](https://console.firebase.google.com/) i kreiraj novi Firebase projekat.
3. Dodaj Web aplikaciju u Firebase projektu.
4. U `app.js` zamijeni vrijednosti u objektu `firebaseConfig` svojim Firebase konfiguracijskim podacima.
5. U Firebase konzoli otvori **Authentication → Sign-in method** i omogući **Google**.
6. U **Authentication → Settings → Authorized domains** dodaj domenu na kojoj pokrećeš aplikaciju (npr. `localhost` i Firebase Hosting domen).
7. Pokreni projekat preko lokalnog servera. Preporuka je VS Code ekstenzija **Live Server**. Nemoj otvarati `index.html` direktno preko `file://` adrese.

## Firebase Hosting (opcionalno)

Instaliraj Firebase CLI, prijavi se i inicijaliziraj Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

Kada te Firebase pita za public direktorij, izaberi direktorij projekta (ili napravi `public` folder i u njega smjesti `index.html`, `style.css` i `app.js`). Za jednostavniju postavku možeš koristiti `.` kao public direktorij, ako je konfiguracija prilagođena projektu.

## GitHub predaja

1. Kreiraj GitHub repozitorij.
2. Postavi sve projektne datoteke na GitHub.
3. U GitHub postavkama repozitorija otvori **Settings → Collaborators** i dodaj `gebiuslab.ba@gmail.com`.
4. U ovaj README naknadno upiši link na objavljenu verziju aplikacije, ako je postaviš na Firebase Hosting.

**Live verzija:** Dodati nakon Firebase Hosting deploya.

## Napomena

Firebase konfiguracija u `app.js` trenutno sadrži zamjenske vrijednosti. Aplikacija neće moći izvršiti prijavu dok ne uneseš vlastiti `firebaseConfig` i ne omogućiš Google provider u Firebase konzoli.
