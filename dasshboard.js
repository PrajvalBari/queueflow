/* ==========================================
   LOGIN CHECK
========================================== */

if (localStorage.getItem("isLoggedIn") !== "true") {

    window.location.href = "login.html";

}

/* ==========================================
   USER NAME
========================================== */

const userName = localStorage.getItem("userName") || "Prajval";

const heading = document.querySelector(".topbar h1");

if (heading) {

    heading.innerHTML = `Hello, ${userName} 👋`;

}

/* ==========================================
   DARK MODE
========================================== */

const darkBtn = document.querySelector(".fa-moon");

darkBtn?.parentElement.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );

});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

/* ==========================================
   LIVE TOKEN COUNTDOWN
========================================== */

let wait = 12;

const waitText = document.querySelector(".token-card h3");

if (waitText) {

    const timer = setInterval(() => {

        wait--;

        if (wait <= 0) {

            waitText.innerHTML = "It's Your Turn 🎉";

            clearInterval(timer);

        } else {

            waitText.innerHTML = wait + " Minutes";

        }

    }, 60000);

}

/* ==========================================
   PROGRESS BAR
========================================== */

const fill = document.querySelector(".fill");

let width = 72;

setInterval(() => {

    if (!fill) return;

    width++;

    if (width > 100) width = 72;

    fill.style.width = width + "%";

}, 4000);

/* ==========================================
   NOTIFICATION BUTTON
========================================== */

const bell = document.querySelector(".fa-bell");

bell?.parentElement.addEventListener("click", () => {

    alert(
`Notifications

• Appointment starts in 12 minutes.

• Blood Report Uploaded.

• New Clinic Added Nearby.`
    );

});

/* ==========================================
   PROFILE CLICK
========================================== */

const profile = document.querySelector(".top-actions img");

profile?.addEventListener("click", () => {

    alert(
`Patient Profile

Name : ${userName}

Status : Active

Appointments : 26`
    );

});

/* ==========================================
   SIDEBAR ACTIVE
========================================== */

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

    });

});

/* ==========================================
   BOOK BUTTON
========================================== */

document.querySelectorAll(".clinic-card button").forEach(btn => {

    btn.addEventListener("click", () => {

        window.location.href = "booking.html";

    });

});

/* ==========================================
   LOGOUT FUNCTION
========================================== */

function logout(){

    localStorage.removeItem("isLoggedIn");

    window.location.href="login.html";

}

console.log("✅ Dashboard Loaded");