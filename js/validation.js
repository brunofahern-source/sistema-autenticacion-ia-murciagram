export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_REGEX = /^\+?[0-9\s-]{9,15}$/;
export const DNI_NIE_REGEX = /^([0-9]{8}|[XYZxyz][0-9]{7})[A-Za-z]$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email).trim());
}

export function evaluatePasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = {
    0: "Introduce al menos 8 caracteres",
    1: "Seguridad débil (añade mayúsculas y números)",
    2: "Seguridad media (añade números o símbolos)",
    3: "Seguridad buena",
    4: "Seguridad muy fuerte"
  };

  return { score, label: labels[score] };
}

export function validateBirthDate(dateValue) {
  if (!dateValue) {
    return { valid: false, message: "Introduce tu fecha de nacimiento." };
  }

  const birthDate = new Date(dateValue + "T00:00:00");
  const today = new Date();

  if (Number.isNaN(birthDate.getTime())) {
    return { valid: false, message: "La fecha introducida no es válida." };
  }

  if (birthDate > today) {
    return { valid: false, message: "La fecha de nacimiento no puede ser futura." };
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 14) {
    return {
      valid: false,
      message: "Debes tener al menos 14 años para registrarte (Art. 7 LOPDGDD)."
    };
  }

  if (age > 120) {
    return { valid: false, message: "Comprueba el año de nacimiento introducido." };
  }

  return { valid: true, message: "" };
}

export function setFieldError(inputEl, message) {
  const group = inputEl.closest(".form-group");
  if (!group) return;

  const errorEl = group.querySelector(".error-message");
  const errorTextEl = errorEl ? errorEl.querySelector("span") : null;

  if (message) {
    group.classList.add("has-error");
    group.classList.remove("is-valid");
    inputEl.setAttribute("aria-invalid", "true");
    if (errorTextEl) errorTextEl.textContent = message;
  } else {
    group.classList.remove("has-error");
    inputEl.setAttribute("aria-invalid", "false");
    if (inputEl.value.trim() !== "") {
      group.classList.add("is-valid");
    } else {
      group.classList.remove("is-valid");
    }
    if (errorTextEl) errorTextEl.textContent = "";
  }
}

export function showFormAlert(alertEl, type, message) {
  if (!alertEl) return;
  alertEl.className = `alert alert--${type} visible`;
  const textNode = alertEl.querySelector(".alert-text");
  if (textNode) {
    textNode.textContent = message;
  }
}

export function hideFormAlert(alertEl) {
  if (!alertEl) return;
  alertEl.className = "alert";
}

export function initPasswordToggles() {
  const buttons = document.querySelectorAll(".toggle-password");

  const eyeOpenSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`;

  const eyeOffSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
      <line x1="2" y1="2" x2="22" y2="22"/>
    </svg>`;

  buttons.forEach((btn) => {
    const targetId = btn.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (!input) return;

    btn.addEventListener("click", () => {
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.setAttribute("aria-pressed", String(isPassword));
      btn.setAttribute(
        "aria-label",
        isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
      );
      btn.innerHTML = isPassword ? eyeOffSvg : eyeOpenSvg;
    });
  });
}

export function setButtonLoading(buttonEl, isLoading, loadingText, defaultText) {
  if (!buttonEl) return;
  buttonEl.disabled = isLoading;
  if (isLoading) {
    buttonEl.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${loadingText}</span>`;
  } else {
    buttonEl.textContent = defaultText;
  }
}

export function mapFirebaseError(errorCode) {
  const messages = {
    "auth/email-already-in-use":
      "Ya existe una cuenta registrada con este correo electrónico.",
    "auth/invalid-email":
      "El formato del correo electrónico no es válido.",
    "auth/weak-password":
      "La contraseña es demasiado débil. Usa al menos 8 caracteres combinando letras y números.",
    "auth/invalid-credential":
      "Correo electrónico o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo.",
    "auth/user-not-found":
      "Correo electrónico o contraseña incorrectos.",
    "auth/wrong-password":
      "Correo electrónico o contraseña incorrectos.",
    "auth/too-many-requests":
      "Demasiados intentos fallidos. Espera unos minutos antes de volver a intentarlo.",
    "auth/network-request-failed":
      "No se pudo conectar con el servidor. Comprueba tu conexión a Internet.",
    "auth/operation-not-allowed":
      "El proveedor de correo y contraseña no está habilitado en la consola de Firebase.",
    "permission-denied":
      "No tienes permisos en Firestore. Revisa las reglas de seguridad configuradas."
  };

  return (
    messages[errorCode] ||
    "Ha ocurrido un error inesperado al procesar tu solicitud. Inténtalo de nuevo."
  );
}
