// ==========================================
// ACTIVE NAVBAR + STICKY HEADER
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href").includes(current)
        ) {
            link.classList.add("active");
        }

    });

    // STICKY HEADER

    const header = document.querySelector(".header");

    header.classList.toggle(
        "sticky",
        window.scrollY > 100
    );

});

// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("bx-menu");
        icon.classList.add("bx-x");

    } else {

        icon.classList.remove("bx-x");
        icon.classList.add("bx-menu");

    }

});

// ==========================================
// CLOSE MOBILE MENU WHEN LINK CLICKED
// ==========================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {

            icon.classList.remove("bx-x");
            icon.classList.add("bx-menu");

        }

    });

});

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".skill-box, .education-box, .project-card, .certificate-box, .contact-box"
);

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

};

// Initial State

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "all 0.6s ease";

});

window.addEventListener(
    "scroll",
    revealOnScroll
);

window.addEventListener(
    "load",
    revealOnScroll
);

// ==========================================
// PROJECT CARD HOVER GLOW
// ==========================================

const projectCards =
    document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 0 25px rgba(139,92,246,0.25)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});

// ==========================================
// CERTIFICATE CARD HOVER GLOW
// ==========================================

const certificateCards =
    document.querySelectorAll(".certificate-box");

certificateCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 0 25px rgba(139,92,246,0.25)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});

// ==========================================
// CONTACT CARD HOVER GLOW
// ==========================================

const contactCards =
    document.querySelectorAll(".contact-box");

contactCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 0 25px rgba(139,92,246,0.25)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});

// ==========================================
// AUTO UPDATE FOOTER YEAR
// ==========================================

const footerText =
    document.querySelector(".footer p");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Rachit Sharma | MERN Stack Developer`;

}

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(
    "%cPortfolio Loaded Successfully 🚀",
    "color:#8b5cf6; font-size:16px; font-weight:bold;"
);