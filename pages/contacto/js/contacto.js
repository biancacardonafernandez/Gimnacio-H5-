(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Campos centralizados para validar y reutilizar mensajes de error.
  const fields = {
    name: form.elements.name,
    email: form.elements.email,
    phone: form.elements.phone,
    plan: form.elements.plan,
    message: form.elements.message
  };

  const selectedPlan = sessionStorage.getItem("h5SelectedPlan");
  if (selectedPlan && fields.plan) {
    fields.plan.value = selectedPlan;
  }

  const setError = (field, message) => {
    const error = document.getElementById(`${field.name}-error`);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.setAttribute("aria-describedby", `${field.name}-error`);
    if (error) error.textContent = message;
  };

  // Reglas simples y rápidas para mantener una experiencia fluida.
  const validators = {
    name: (value) => value.trim().length >= 3 ? "" : "Escribe tu nombre completo.",
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Ingresa un correo válido.",
    phone: (value) => /^[0-9+\s-]{7,18}$/.test(value.trim()) ? "" : "Ingresa un teléfono válido.",
    plan: (value) => value ? "" : "Selecciona un plan de interés.",
    message: (value) => value.trim().length >= 10 ? "" : "Cuéntanos tu objetivo en al menos 10 caracteres."
  };

  const validateField = (field) => {
    const message = validators[field.name](field.value);
    setError(field, message);
    return !message;
  };

  Object.values(fields).forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Object.values(fields).every(validateField);
    const success = document.getElementById("form-success");

    if (!isValid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      if (success) success.textContent = "";
      return;
    }

    form.reset();
    sessionStorage.removeItem("h5SelectedPlan");
    Object.values(fields).forEach((field) => field.setAttribute("aria-invalid", "false"));
    if (success) {
      success.textContent = "Solicitud enviada correctamente. Te contactaremos pronto.";
    }
  });
})();
