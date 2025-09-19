// Navegación activa
document.addEventListener("DOMContentLoaded", () => {
  // Obtener la página actual
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  // Actualizar enlaces de navegación
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.classList.remove("active")
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    }
  })
})

// Formulario de newsletter
const newsletterForm = document.getElementById("newsletterForm")
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault()
    const email = this.querySelector('input[type="email"]').value

    // Simulación de envío
    alert(`¡Gracias por suscribirte! Te hemos enviado un email de confirmación a ${email}`)
    this.reset()
  })
}

// Formulario de contacto
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Obtener datos del formulario
    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    // Validación básica
    if (!data.nombre || !data.email || !data.mensaje) {
      alert("Por favor, completa todos los campos obligatorios.")
      return
    }

    // Simulación de envío
    alert("¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.")
    this.reset()
  })
}

// Animaciones al hacer scroll
function animateOnScroll() {
  const elements = document.querySelectorAll(".post-card, .team-member, .contact-card, .value-card")

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  elements.forEach((element) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(20px)"
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(element)
  })
}

// Inicializar animaciones cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", animateOnScroll)

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Efecto parallax sutil en hero images
function parallaxEffect() {
  const heroImages = document.querySelectorAll(".hero-image img")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5

    heroImages.forEach((img) => {
      img.style.transform = `translateY(${rate}px)`
    })
  })
}

// Inicializar efecto parallax
document.addEventListener("DOMContentLoaded", parallaxEffect)

// Lazy loading para imágenes
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]")

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
}

// Inicializar lazy loading
document.addEventListener("DOMContentLoaded", lazyLoadImages)

// Manejo de errores de imágenes
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img")

  images.forEach((img) => {
    img.addEventListener("error", function () {
      // Imagen de placeholder en caso de error
      this.src =
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgNzVIMjI1VjEyNUgxNzVWNzVaIiBmaWxsPSIjOUI5QkEwIi8+CjxwYXRoIGQ9Ik0yMDAgOTBMMjEwIDEwNUgxOTBMMjAwIDkwWiIgZmlsbD0iI0Y5RkFGQiIvPgo8L3N2Zz4K"
      this.alt = "Imagen no disponible"
    })
  })
})

// Función para mostrar notificaciones
function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Estilos para la notificación
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === "success" ? "#10B981" : "#EF4444"};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `

  document.body.appendChild(notification)

  // Mostrar notificación
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Ocultar notificación después de 3 segundos
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Mejorar formularios con notificaciones
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault()
    const email = this.querySelector('input[type="email"]').value

    showNotification(`¡Gracias por suscribirte! Te hemos enviado un email de confirmación a ${email}`)
    this.reset()
  })
}

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    if (!data.nombre || !data.email || !data.mensaje) {
      showNotification("Por favor, completa todos los campos obligatorios.", "error")
      return
    }

    showNotification("¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.")
    this.reset()
  })
}
