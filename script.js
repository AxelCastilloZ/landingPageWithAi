// ===================================================
// BURGER BEAST - SCRIPT (ESPAÑOL)
// Funcionalidad: Menú dinámico, testimonios,
// scroll suave, navbar, animaciones
// ===================================================

// ===== DATOS DEL MENÚ =====
const menuData = [
    {
        name: "Classic Beast",
        description: "Carne de res 200g a la parrilla, queso cheddar fundido, lechuga fresca, tomate y nuestra salsa beast secreta.",
        price: "₡4,500",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
        badge: "Popular"
    },
    {
        name: "Inferno Burger",
        description: "Doble carne 300g, jalapeños, salsa habanero, queso pepper jack y cebolla caramelizada al fuego.",
        price: "₡5,800",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop",
        badge: "🔥 Picante"
    },
    {
        name: "Green Beast",
        description: "Hamburguesa vegetariana de garbanzos y quinoa, aguacate, brotes frescos y aderezo de yogur con hierbas.",
        price: "₡4,200",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop",
        badge: null
    },
    {
        name: "Gold Beast",
        description: "Angus premium 250g, queso brie, cebolla caramelizada, rúcula, tocineta crocante y reducción de miel mostaza.",
        price: "₡6,500",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop",
        badge: "Premium"
    },
    {
        name: "BBQ Monster",
        description: "Carne ahumada 200g, salsa BBQ casera, aros de cebolla crujientes, queso gouda y pepinillos.",
        price: "₡5,200",
        image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=600&h=400&fit=crop",
        badge: null
    },
    {
        name: "Triple Threat",
        description: "Triple carne 450g, triple queso (cheddar, suizo, americano), tocineta doble y salsa beast especial.",
        price: "₡7,800",
        image: "https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?w=600&h=400&fit=crop",
        badge: "Nuevo"
    }
];


// ===== DATOS DE TESTIMONIOS =====
const testimonialsData = [
    {
        name: "Carlos Méndez",
        role: "Cliente frecuente",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "La Classic Beast es simplemente adictiva. La salsa secreta es otro nivel. Vengo todas las semanas y nunca me canso.",
        burger: "Classic Beast"
    },
    {
        name: "María Fernanda López",
        role: "Food Blogger",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "He probado hamburguesas en todo el país y Burger Beast está en mi top 3. La Gold Beast con queso brie es una experiencia gourmet a precio accesible.",
        burger: "Gold Beast"
    },
    {
        name: "Andrés Rojas",
        role: "Amante del picante",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "Si te gusta el picante, la Inferno Burger es obligatoria. El nivel de sabor con los jalapeños y la habanero es perfecto. ¡No apto para cobardes!",
        burger: "Inferno Burger"
    },
    {
        name: "Sofía Herrera",
        role: "Vegetariana feliz",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "Por fin un lugar que se toma en serio la opción vegetariana. La Green Beast no es un relleno del menú, es una hamburguesa de verdad. ¡Gracias Burger Beast!",
        burger: "Green Beast"
    },
    {
        name: "Diego Vargas",
        role: "Deportista",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        rating: 4,
        text: "Después de entrenar no hay nada mejor que una Triple Threat. La cantidad de proteína es brutal y el sabor es increíble. Mi recompensa favorita.",
        burger: "Triple Threat"
    },
    {
        name: "Laura Castillo",
        role: "Mamá de 3",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "Llevé a mis hijos y quedaron encantados. El ambiente es genial para familias, la comida sale rápido y las porciones son generosas. Volveremos pronto.",
        burger: "BBQ Monster"
    }
];


// ===== RENDERIZAR MENÚ =====
function renderMenu() {
    const container = document.getElementById("menu-container");
    if (!container) return;

    container.innerHTML = menuData.map(burger => {
        const badgeHTML = burger.badge
            ? `<div class="menu-card-badge">${burger.badge}</div>`
            : "";

        return `
            <div class="col-lg-4 col-md-6">
                <div class="menu-card">
                    ${badgeHTML}
                    <img src="${burger.image}" alt="${burger.name}" class="menu-card-img">
                    <div class="menu-card-body">
                        <h3 class="menu-card-name">${burger.name}</h3>
                        <p class="menu-card-desc">${burger.description}</p>
                        <div class="menu-card-footer">
                            <span class="menu-price">${burger.price}</span>
                            <button class="menu-order-btn" onclick="handleOrder('${burger.name}')">Ordenar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}


// ===== RENDERIZAR TESTIMONIOS =====
function renderTestimonials() {
    const container = document.getElementById("testimonials-container");
    if (!container) return;

    container.innerHTML = testimonialsData.map(t => {
        // Generar estrellas según el rating
        const stars = "★".repeat(t.rating) + "☆".repeat(5 - t.rating);

        return `
            <div class="col-lg-4 col-md-6">
                <div class="testimonial-card">
                    <div class="testimonial-stars">${stars}</div>
                    <p class="testimonial-text">"${t.text}"</p>
                    <div class="testimonial-author">
                        <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar">
                        <div class="testimonial-info">
                            <span class="testimonial-name">${t.name}</span>
                            <span class="testimonial-role">${t.role}</span>
                        </div>
                    </div>
                    <div class="testimonial-burger">
                        <i class="bi bi-heart-fill"></i> ${t.burger}
                    </div>
                </div>
            </div>
        `;
    }).join("");
}


// ===== MANEJAR ORDEN =====
function handleOrder(burgerName) {
    const phone = "50600000000";
    const message = encodeURIComponent(`¡Hola! 🍔 Quiero ordenar una ${burgerName} de Burger Beast.`);
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}


// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }

            const navCollapse = document.getElementById("navMenu");
            if (navCollapse && navCollapse.classList.contains("show")) {
                new bootstrap.Collapse(navCollapse).hide();
            }
        });
    });
}


// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
    const nav = document.querySelector(".navbar-beast");
    if (!nav) return;

    window.addEventListener("scroll", () => {
        nav.style.background = window.scrollY > 50
            ? "rgba(59, 35, 20, 0.98)"
            : "";
    });
}


// ===== ANIMACIONES AL SCROLL =====
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        },
        { threshold: 0.1 }
    );

    // Animar menu cards
    document.querySelectorAll(".menu-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(card);
    });

    // Animar testimonial cards
    document.querySelectorAll(".testimonial-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(card);
    });
}


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    renderTestimonials();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
});