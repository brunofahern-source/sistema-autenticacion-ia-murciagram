import {
  createUserWithEmailAndPassword,
  updateProfile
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
  PHONE_REGEX,
  DNI_NIE_REGEX,
  evaluatePasswordStrength,
  validateBirthDate,
  setFieldError,
  showFormAlert,
  hideFormAlert,
  initPasswordToggles,
  setButtonLoading,
  mapFirebaseError
} from "./validation.js";

document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();

  const form = document.getElementById("registerForm");
  const alertBox = document.getElementById("formAlert");
  const submitBtn = document.getElementById("submitRegister");
  const configBanner = document.getElementById("firebaseConfigNotice");

  if (!isFirebaseConfigured() && configBanner) {
    configBanner.classList.add("visible");
  }

  const fields = {
    nombre: document.getElementById("nombre"),
    apellidos: document.getElementById("apellidos"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
    fechaNacimiento: document.getElementById("fechaNacimiento"),
    direccion: document.getElementById("direccion"),
    telefono: document.getElementById("telefono"),
    documento: document.getElementById("documento"),
    rgpd: document.getElementById("rgpd")
  };

  const strengthContainer = document.getElementById("passwordStrength");
  const strengthLabel = document.getElementById("strengthLabel");

  const validators = {
    nombre() {
      const val = fields.nombre.value.trim();
      if (!val) return "Introduce tu nombre.";
      if (val.length < 2) return "El nombre debe tener al menos 2 caracteres.";
      return "";
    },
    apellidos() {
      const val = fields.apellidos.value.trim();
      if (!val) return "Introduce tus apellidos.";
      if (val.length < 2) return "Los apellidos deben tener al menos 2 caracteres.";
      return "";
    },
    email() {
      const val = fields.email.value.trim();
      if (!val) return "Introduce tu correo electrónico.";
      if (!isValidEmail(val)) {
        return "Introduce un correo electrónico válido (ejemplo: usuario@dominio.com).";
      }
      return "";
    },
    password() {
      const val = fields.password.value;
      if (!val) return "Crea una contraseña.";
      if (val.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
      if (!/[A-Za-z]/.test(val) || !/[0-9]/.test(val)) {
        return "Incluye al menos una letra y un número para mayor seguridad.";
      }
      return "";
    },
    confirmPassword() {
      const val = fields.confirmPassword.value;
      if (!val) return "Repite la contraseña para confirmarla.";
      if (val !== fields.password.value) {
        return "Las contraseñas no coinciden.";
      }
      return "";
    },
    fechaNacimiento() {
      const res = validateBirthDate(fields.fechaNacimiento.value);
      return res.valid ? "" : res.message;
    },
    direccion() {
      const val = fields.direccion.value.trim();
      if (!val) return "Introduce tu dirección postal.";
      if (val.length < 5) return "Introduce una dirección postal más completa.";
      return "";
    },
    telefono() {
      const val = fields.telefono.value.trim();
      if (!val) return "";
      if (!PHONE_REGEX.test(val)) {
        return "Formato de teléfono no válido (ejemplo: +34 600 123 456).";
      }
      return "";
    },
    documento() {
      const val = fields.documento.value.trim();
      if (!val) return "";
      if (!DNI_NIE_REGEX.test(val)) {
        return "Formato de DNI/NIE no válido (ejemplo: 12345678A o X1234567L).";
      }
      return "";
    },
    rgpd() {
      if (!fields.rgpd.checked) {
        return "Debes aceptar la información de protección de datos (RGPD y LOPDGDD) para registrarte.";
      }
      return "";
    }
  };

  fields.password.addEventListener("input", () => {
    const { score, label } = evaluatePasswordStrength(fields.password.value);
    if (strengthContainer) {
      strengthContainer.setAttribute("data-level", String(score));
    }
    if (strengthLabel) {
      strengthLabel.textContent = label;
    }

    if (fields.confirmPassword.value.length > 0) {
      setFieldError(fields.confirmPassword, validators.confirmPassword());
    }
  });

  Object.keys(fields).forEach((key) => {
    const el = fields[key];
    if (!el) return;

    const eventType = el.type === "checkbox" || el.type === "date" ? "change" : "blur";
    el.addEventListener(eventType, () => {
      setFieldError(el, validators[key]());
    });

    if (el.type !== "checkbox") {
      el.addEventListener("input", () => {
        const group = el.closest(".form-group");
        if (group && group.classList.contains("has-error")) {
          setFieldError(el, validators[key]());
        }
      });
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideFormAlert(alertBox);

    let firstInvalidField = null;
    let isFormValid = true;

    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      const errMsg = validators[key]();
      setFieldError(el, errMsg);
      if (errMsg && isFormValid) {
        isFormValid = false;
        firstInvalidField = el;
      }
    });

    if (!isFormValid) {
      showFormAlert(
        alertBox,
        "error",
        "Por favor, corrige los campos marcados antes de completar el registro."
      );
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    if (!isFirebaseConfigured()) {
      showFormAlert(
        alertBox,
        "warning",
        "Validaciones correctas, pero falta configurar tus credenciales reales de Firebase en js/firebase-config.js."
      );
      return;
    }

    setButtonLoading(submitBtn, true, "Creando cuenta...", "Crear cuenta");

    try {
      const email = fields.email.value.trim().toLowerCase();
      const password = fields.password.value;
      const nombre = fields.nombre.value.trim();
      const apellidos = fields.apellidos.value.trim();

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: `${nombre} ${apellidos}` });

      const profileData = {
        uid: user.uid,
        nombre,
        apellidos,
        email,
        fechaNacimiento: fields.fechaNacimiento.value,
        direccionPostal: fields.direccion.value.trim(),
        telefono: fields.telefono.value.trim() || null,
        documentoIdentidad: fields.documento.value.trim().toUpperCase() || null,
        consentimientoRgpd: true,
        fechaRegistro: serverTimestamp(),
        ultimoAcceso: serverTimestamp()
      };

      await setDoc(doc(db, "usuarios", user.uid), profileData);

      await addDoc(collection(db, "usuarios", user.uid, "accesos"), {
        tipo: "registro",
        email,
        fechaAcceso: serverTimestamp(),
        navegador: navigator.userAgent
      });

      showFormAlert(
        alertBox,
        "success",
        "¡Cuenta creada correctamente! Redirigiendo a MurciaGram..."
      );

      form.reset();
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1300);
    } catch (error) {
      console.error("Error en el registro:", error);
      showFormAlert(alertBox, "error", mapFirebaseError(error.code));
      setButtonLoading(submitBtn, false, "", "Crear cuenta");
    }
  });
});
