import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  doc,
  getDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import { auth, db, isFirebaseConfigured } from "./firebase-config.js";

document.addEventListener("DOMContentLoaded", () => {
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.getElementById("userDropdown");
  const guestMenuItems = document.getElementById("guestMenuItems");
  const authMenuItems = document.getElementById("authMenuItems");
  const userBtnLabel = document.getElementById("userBtnLabel");
  const userAvatarContainer = document.getElementById("userAvatarContainer");
  const dropdownUserName = document.getElementById("dropdownUserName");
  const dropdownUserEmail = document.getElementById("dropdownUserEmail");
  const logoutBtn = document.getElementById("logoutBtn");
  const panelLogoutBtn = document.getElementById("panelLogoutBtn");

  const guestSection = document.getElementById("guestSection");
  const userDashboard = document.getElementById("userDashboard");
  const profileDetails = document.getElementById("profileDetails");
  const accessList = document.getElementById("accessList");
  const configNotice = document.getElementById("indexConfigNotice");

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = userDropdown.classList.toggle("open");
      userMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!userDropdown.contains(e.target) && !userMenuBtn.contains(e.target)) {
        userDropdown.classList.remove("open");
        userMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        userDropdown.classList.remove("open");
        userMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function formatTimestamp(ts) {
    if (!ts || typeof ts.toDate !== "function") return "Recién registrado";
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "medium",
      timeStyle: "medium"
    }).format(ts.toDate());
  }

  function getInitials(name, email) {
    const source = (name || email || "U").trim();
    const parts = source.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return source.slice(0, 2).toUpperCase();
  }

  async function handleLogout() {
    if (!auth) return;
    await signOut(auth);
    window.location.href = "login.html";
  }

  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);
  if (panelLogoutBtn) panelLogoutBtn.addEventListener("click", handleLogout);

  if (!isFirebaseConfigured()) {
    if (configNotice) configNotice.classList.add("visible");
    return;
  }

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      guestMenuItems.classList.remove("hidden");
      authMenuItems.classList.add("hidden");
      guestSection.classList.remove("hidden");
      userDashboard.classList.add("hidden");
      userBtnLabel.textContent = "Acceso";
      userAvatarContainer.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>`;
      return;
    }

    guestMenuItems.classList.add("hidden");
    authMenuItems.classList.remove("hidden");
    guestSection.classList.add("hidden");
    userDashboard.classList.remove("hidden");

    const displayName = user.displayName || "Usuario";
    userBtnLabel.textContent = displayName.split(" ")[0];
    userAvatarContainer.innerHTML = `<span class="user-avatar-badge">${getInitials(displayName, user.email)}</span>`;
    dropdownUserName.textContent = displayName;
    dropdownUserEmail.textContent = user.email;

    try {
      const profileSnap = await getDoc(doc(db, "usuarios", user.uid));
      const data = profileSnap.exists() ? profileSnap.data() : {};

      const rows = [
        { label: "Nombre completo", value: `${data.nombre || ""} ${data.apellidos || ""}`.trim() || displayName },
        { label: "Correo electrónico", value: data.email || user.email },
        { label: "Fecha de nacimiento", value: data.fechaNacimiento || "No especificada" },
        { label: "Dirección postal", value: data.direccionPostal || "No especificada" },
        { label: "Teléfono", value: data.telefono || "No especificado" },
        { label: "DNI / NIE", value: data.documentoIdentidad || "No especificado" }
      ];

      profileDetails.innerHTML = rows
        .map(
          (row) => `
            <div class="profile-item">
              <dt>${row.label}</dt>
              <dd>${escapeHtml(row.value)}</dd>
            </div>`
        )
        .join("");

      const accesosQuery = query(
        collection(db, "usuarios", user.uid, "accesos"),
        orderBy("fechaAcceso", "desc"),
        limit(8)
      );
      const accesosSnap = await getDocs(accesosQuery);

      if (accesosSnap.empty) {
        accessList.innerHTML = `<li class="access-item"><span>No hay accesos registrados todavía.</span></li>`;
      } else {
        accessList.innerHTML = accesosSnap.docs
          .map((docSnap) => {
            const acc = docSnap.data();
            const isReg = acc.tipo === "registro";
            const badgeClass = isReg ? "pill pill--success" : "pill";
            const badgeText = isReg ? "Registro" : "Inicio de sesión";
            return `
              <li class="access-item">
                <span class="access-date">${formatTimestamp(acc.fechaAcceso)}</span>
                <span class="${badgeClass}">${badgeText}</span>
              </li>`;
          })
          .join("");
      }
    } catch (err) {
      console.error("Error cargando datos de Firestore:", err);
      profileDetails.innerHTML = `
        <div class="profile-item">
          <dt>Aviso</dt>
          <dd>No se pudieron cargar los datos de Firestore. Revisa las reglas de seguridad.</dd>
        </div>`;
    }
  });
});

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
