// ===================================================
// BURGER BEAST - SCRIPT (ENGLISH)
// Features: Dynamic menu, testimonials,
// smooth scroll, navbar, animations
// ===================================================

// ===== MENU DATA =====
const menuData = [
    {
        name: "Classic Beast",
        description: "200g beef patty flame-grilled, melted cheddar cheese, fresh lettuce, tomato, and our secret beast sauce.",
        price: "$8.50",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
        badge: "Popular"
    },
    {
        name: "Inferno Burger",
        description: "Double 300g patty, jalapeños, habanero sauce, pepper jack cheese, and fire-caramelized onions.",
        price: "$11.00",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop",
        badge: "🔥 Spicy"
    },
    {
        name: "Green Beast",
        description: "Veggie patty made with chickpeas and quinoa, avocado, fresh sprouts, and herb yogurt dressing.",
        price: "$7.90",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop",
        badge: null
    },
    {
        name: "Gold Beast",
        description: "250g premium Angus beef, brie cheese, caramelized onions, arugula, crispy bacon, and honey mustard reduction.",
        price: "$12.50",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop",
        badge: "Premium"
    },
    {
        name: "BBQ Monster",
        description: "200g smoked beef patty, homemade BBQ sauce, crispy onion rings, gouda cheese, and pickles.",
        price: "$9.80",
        image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=600&h=400&fit=crop",
        badge: null
    },
    {
        name: "Triple Threat",
        description: "Triple 450g patty, triple cheese (cheddar, Swiss, American), double bacon, and special beast sauce.",
        price: "$14.90",
        image: "https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?w=600&h=400&fit=crop",
        badge: "New"
    }
];


// ===== TESTIMONIALS DATA =====
const testimonialsData = [
    {
        name: "Carlos Mendez",
        role: "Regular customer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "The Classic Beast is simply addictive. The secret sauce is on another level. I come every week and I never get tired of it.",
        burger: "Classic Beast"
    },
    {
        name: "Maria Lopez",
        role: "Food Blogger",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "I've tried burgers all across the country and Burger Beast is in my top 3. The Gold Beast with brie cheese is a gourmet experience at an affordable price.",
        burger: "Gold Beast"
    },
    {
        name: "Andrew Rojas",
        role: "Spice lover",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "If you love spicy food, the Inferno Burger is a must. The flavor level with the jalapeños and habanero is perfect. Not for the faint-hearted!",
        burger: "Inferno Burger"
    },
    {
        name: "Sophie Herrera",
        role: "Happy vegetarian",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "Finally a place that takes the veggie option seriously. The Green Beast isn't just a menu filler, it's a real burger. Thank you Burger Beast!",
        burger: "Green Beast"
    },
    {
        name: "Diego Vargas",
        role: "Athlete",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        rating: 4,
        text: "After a workout there's nothing better than a Triple Threat. The amount of protein is insane and the flavor is incredible. My favorite reward.",
        burger: "Triple Threat"
    },
    {
        name: "Laura Castillo",
        role: "Mom of 3",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
        rating: 5,
        text: "I took my kids and they loved it. The vibe is great for families, the food comes out fast, and the portions are generous. We'll be back soon.",
        burger: "BBQ Monster"
    }
];


// ===== RENDER MENU =====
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
                            <button class="menu-order-btn" onclick="handleOrder('${burger.name}')">Order</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}


// ===== RENDER TESTIMONIALS =====
function renderTestimonials() {
    const container = document.getElementById("testimonials-container");
    if (!container) return;

    container.innerHTML = testimonialsData.map(t => {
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


// ===== HANDLE ORDER =====
function handleOrder(burgerName) {
    const phone = "50600000000";
    const message = encodeURIComponent(`Hi! 🍔 I'd like to order a ${burgerName} from Burger Beast.`);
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


// ===== SCROLL ANIMATIONS =====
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

    // Animate menu cards
    document.querySelectorAll(".menu-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(card);
    });

    // Animate testimonial cards
    document.querySelectorAll(".testimonial-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(card);
    });
}


// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    renderTestimonials();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
});