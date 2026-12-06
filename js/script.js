/* =====================================================
   LANGUAGE
===================================================== */

let currentLanguage = "es";

const languageButtons = document.querySelectorAll(".language-button");

function updateLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-es][data-it]").forEach(element => {
        element.textContent = element.dataset[language];
    });

    languageButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.language === language
        );
    });

    document.querySelectorAll("option[data-es][data-it]").forEach(option => {
        option.textContent = option.dataset[language];
    });
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        updateLanguage(button.dataset.language);
    });
});


/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav?.classList.remove("active");
    });
});


/* =====================================================
   COURSE & PRODUCT BUTTONS
===================================================== */

const courseButtons = document.querySelectorAll(".course-button");
const courseSelect = document.querySelector("#course");

courseButtons.forEach(button => {
    button.addEventListener("click", () => {
        const course = button.dataset.course;

        if (courseSelect && course) {
            courseSelect.value = course;
        }

        document.querySelector("#contacto")?.scrollIntoView({
            behavior: "smooth"
        });
    });
});


/* =====================================================
   FORM
===================================================== */

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const emailInput = contactForm.querySelector("#email");
        const courseSelectForm = contactForm.querySelector("#course");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        // 1. Validación de Email
        const emailValue = emailInput ? emailInput.value.trim() : "";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValue || !emailRegex.test(emailValue)) {
            if (formMessage) {
                formMessage.textContent = currentLanguage === "es"
                    ? "Por favor, ingresá un correo electrónico válido."
                    : "Per favore, inserisci un indirizzo email valido.";
            }
            emailInput?.focus();
            return;
        }

        // 2. Validación de Curso / Producto / Motivo seleccionado
        const courseValue = courseSelectForm ? courseSelectForm.value : "";

        if (!courseValue) {
            if (formMessage) {
                formMessage.textContent = currentLanguage === "es"
                    ? "Por favor, seleccioná un curso, producto o motivo de consulta."
                    : "Per favore, seleziona un corso, prodotto o motivo di richiesta.";
            }
            courseSelectForm?.focus();
            return;
        }

        // 3. Envío
        if (submitButton) {
            submitButton.disabled = true;
        }

        if (formMessage) {
            formMessage.textContent = currentLanguage === "es"
                ? "Enviando tu consulta..."
                : "Invio della richiesta...";
        }

        try {
            const formData = new FormData(contactForm);

            const response = await fetch("/api/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (response.ok && result.success) {
                if (formMessage) {
                    formMessage.textContent = currentLanguage === "es"
                        ? "¡Gracias por tu consulta! Te responderemos pronto."
                        : "Grazie per la tua richiesta! Ti risponderemo presto.";
                }
                contactForm.reset();
            } else {
                if (formMessage) {
                    formMessage.textContent = currentLanguage === "es"
                        ? "No pudimos enviar tu consulta. Intentá nuevamente."
                        : "Non è stato possibile inviare la richiesta. Riprova.";
                }
                console.error("Server error:", result);
            }
        } catch (error) {
            console.error("Error enviando formulario:", error);

            if (formMessage) {
                formMessage.textContent = currentLanguage === "es"
                    ? "Ocurrió un error. Intentá nuevamente."
                    : "Si è verificato un errore. Riprova.";
            }
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    });
}


/* =====================================================
   YEAR
===================================================== */

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* =====================================================
   IMAGE LIGHTBOX (AGRANDAR IMÁGENES)
===================================================== */

document.addEventListener("click", (event) => {
    const clickedImg = event.target.closest(".product-image img, .gallery-item img");
    const imageModal = document.querySelector("#image-modal");
    const modalImg = document.querySelector("#image-modal-content");
    const modalCaption = document.querySelector("#image-modal-caption");

    // Abrir al cliquear una imagen
    if (clickedImg && imageModal && modalImg) {
        modalImg.src = clickedImg.currentSrc || clickedImg.src;
        modalImg.alt = clickedImg.alt || "";
        if (modalCaption) {
            modalCaption.textContent = clickedImg.alt || "";
        }
        imageModal.classList.add("open");
        imageModal.setAttribute("aria-hidden", "false");
        return;
    }

    // Cerrar al tocar la X o el fondo oscuro
    if (
        imageModal &&
        (event.target.matches(".image-modal-close") || event.target === imageModal)
    ) {
        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");
        if (modalImg) modalImg.src = "";
    }
});

document.addEventListener("keydown", (event) => {
    const imageModal = document.querySelector("#image-modal");
    const modalImg = document.querySelector("#image-modal-content");

    if (event.key === "Escape" && imageModal?.classList.contains("open")) {
        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");
        if (modalImg) modalImg.src = "";
    }
});