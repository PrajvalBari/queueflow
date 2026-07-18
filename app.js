/* ==========================================
   STICKY NAVBAR
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(255,255,255,0.95)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    } else {

        navbar.style.background = "rgba(255,255,255,.75)";
        navbar.style.boxShadow = "none";

    }

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
    ".feature-card, .step, .stat-card, .review-card, .dashboard-card, .cta-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".stat-card h2");

const speed = 120;

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const text = counter.innerText;

        const target = parseInt(text.replace(/\D/g, ""));

        let count = 0;

        const increment = Math.ceil(target / speed);

        const update = () => {

            count += increment;

            if (count >= target) {

                counter.innerText = text;

                return;

            }

            if (text.includes("%")) {

                counter.innerText = count + "%";

            }

            else if (text.includes("K")) {

                counter.innerText = count + "K+";

            }

            else if (text.includes("min")) {

                counter.innerText = count + " min";

            }

            else {

                counter.innerText = count + "+";

            }

            requestAnimationFrame(update);

        }

        update();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => counterObserver.observe(counter));


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   PARALLAX HERO
========================================== */

window.addEventListener("mousemove", (e) => {

    const phone = document.querySelector(".phone");

    if (!phone) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    phone.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});


window.addEventListener("mouseleave", () => {

    const phone = document.querySelector(".phone");

    if (!phone) return;

    phone.style.transform = "rotateX(0deg) rotateY(0deg)";

});


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

document.querySelectorAll(".btn-primary").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left = e.offsetX - diameter / 2 + "px";

        circle.style.top = e.offsetY - diameter / 2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});


/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


console.log("✅ MediQueue Loaded Successfully");