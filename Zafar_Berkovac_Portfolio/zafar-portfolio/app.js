// 1) U Firebase konzoli kreiraj projekat i Web aplikaciju.
// 2) Kopiraj firebaseConfig iz Project settings i zamijeni vrijednosti ispod.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8Ah6QFFuQKW_qOXb_EDb_pgBtF4j731M",
  authDomain: "zafar-portofolio.firebaseapp.com",
  projectId: "zafar-portofolio",
  storageBucket: "zafar-portofolio.firebasestorage.app",
  messagingSenderId: "813599839653",
  appId: "1:813599839653:web:bdf97ae0605ac761b3044c",
  measurementId: "G-HC08DPDS6S"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const googleBtn = document.getElementById("google-btn");
const logoutBtn = document.getElementById("logout-btn");
const authPanel = document.getElementById("auth-panel");
const privateContent = document.getElementById("private-content");
const authError = document.getElementById("auth-error");

// Primjeri projekata — slobodno izmijeni nazive, opise i tehnologije.
const projects = [
  {
    number: "01", type: "WEB APPLICATION", title: "Barber",
    description: "Platforma koja povezuje korisnike s barber shopovima i omogućava jednostavnije zakazivanje termina.",
    tags: ["Next.js", "Supabase", "UI / UX"]
  },
  {
    number: "02", type: "SCHOOL PROJECT", title: "Developer Portfolio",
    description: "Lični portfolio s Google autentifikacijom i privatnim prikazom projekata.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"]
  },
  {
    number: "03", type: "WEB DEVELOPMENT", title: "Digital Workspace",
    description: "Koncept jednostavnog digitalnog prostora za organizaciju ideja, zadataka i svakodnevnih obaveza.",
    tags: ["JavaScript", "CSS", "Responsive"]
  },
  {
    number: "04", type: "UI / UX CONCEPT", title: "Booking Experience",
    description: "Dizajn korisničkog iskustva za brzo i intuitivno rezervisanje usluga putem interneta.",
    tags: ["Figma", "UI / UX", "Prototyping"]
  }
];

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-top">
        <span class="project-number">${project.number} / 04</span>
        <span class="project-type">${project.type}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    </article>
  `).join("");
}

googleBtn.addEventListener("click", async () => {
  authError.textContent = "";
  googleBtn.disabled = true;
  googleBtn.style.opacity = "0.7";
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    console.error("Greška pri Google prijavi:", error);
    authError.textContent = error.code === "auth/popup-closed-by-user"
      ? "Prozor za prijavu je zatvoren. Pokušaj ponovo."
      : "Prijava nije uspjela. Provjeri Firebase postavke i pokušaj ponovo.";
  } finally {
    googleBtn.disabled = false;
    googleBtn.style.opacity = "1";
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Greška pri odjavi:", error);
  }
});

onAuthStateChanged(auth, user => {
  if (user) {
    authPanel.classList.add("hidden");
    privateContent.classList.remove("hidden");
    document.getElementById("user-name").textContent = user.displayName || "Korisnik";
    document.getElementById("user-email").textContent = user.email || "";
    const avatar = document.getElementById("user-avatar");
    avatar.src = user.photoURL || "https://ui-avatars.com/api/?name=User&background=28334b&color=fff";
    avatar.alt = `Profilna fotografija korisnika ${user.displayName || ""}`;
    renderProjects();
  } else {
    privateContent.classList.add("hidden");
    authPanel.classList.remove("hidden");
  }
});
