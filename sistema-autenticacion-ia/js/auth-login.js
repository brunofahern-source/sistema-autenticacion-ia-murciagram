import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  doc,
  setDoc,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import { auth, db, isFirebaseConfigured } from "./firebase-config.js";
import {
  isValidEmail,
  setFieldError,
  showFormAlert,
  hideFormAlert,
  initPasswordToggles,
  setButtonLoading,
  mapFirebaseError
} from "./validation.js";

document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();

  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const alertBox = document.getElementById("loginAlert");
  const submitBtn = document.getElementById("submitLogin");
  const configBanner = document.getElementById("firebaseConfigNotice");

  if (!isFirebaseConfigured() && configBanner) {
    configBanner.classList.add("visible");
  }

  function validateEmailField() {
    const val = emailInput.value.trim();
    if (!val) return "Introduce tu correo electrónico.";
    if (!isValidEmail(val)) {
      return "El formato del correo electrónico no es válido.";
    }
    return "";
  }

  function validatePasswordField() {
    if (!passwordInput.value) {
      return "Introduce tu contraseña.";
    }
    return "";
  }

  emailInput.addEventListener("blur", () => {
    setFieldError(emailInput, validateEmailField());
  });

  emailInput.addEventListener("input", () => {
    if (emailInput.closest(".form-group").classList.contains("has-error")) {
      setFieldError(emailInput, validateEmailField());
    }
  });

  passwordInput.addEventListener("blur", () => {
    setFieldError(passwordInput, validatePasswordField());
  });

  passwordInput.addEventListener("input", () => {
    if (passwordInput.closest(".form-group").classList.contains("has-error")) {
      setFieldError(passwordInput, validatePasswordField());
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideFormAlert(alertBox);

    const emailErr = validateEmailField();
    const passErr = validatePasswordField();

    setFieldError(emailInput, emailErr);
    setFieldError(passwordInput, passErr);

    if (emailErr || passErr) {
      showFormAlert(
        alertBox,
        "error",
        "Revisa el correo electrónico y la contraseña antes de continuar."
      );
      if (emailErr) {
        emailInput.focus();
      } else {
        passwordInput.focus();
      }
      return;
    }

    if (!isFirebaseConfigured()) {
      showFormAlert(
        alertBox,
        "warning",
        "Formulario validado correctamente, pero falta configurar Firebase en js/firebase-config.js."
      );
      return;
    }

    setButtonLoading(submitBtn, true, "Iniciando sesión...", "Iniciar sesión");

    try {
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await addDoc(collection(db, "usuarios", user.uid, "accesos"), {
        tipo: "login",
        email: user.email,
        fechaAcceso: serverTimestamp(),
        navegador: navigator.userAgent
      });

      await setDoc(
        doc(db, "usuarios", user.uid),
        {
          email: user.email,
          ultimoAcceso: serverTimestamp()
        },
        { merge: true }
      );

      showFormAlert(
        alertBox,
        "success",
        "Acceso correcto. Redirigiendo a MurciaGram..."
      );

      setTimeout(() => {
        window.location.href = "index.html";
      }, 900);
    } catch (error) {
      console.error("Error de autenticación:", error);
      showFormAlert(alertBox, "error", mapFirebaseError(error.code));
      setButtonLoading(submitBtn, false, "", "Iniciar sesión");
    }
  });
});
