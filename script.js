/* FENCEGUARD.EXE - JAVASCRIPT */

let progress = 0;

const loadingProgress = document.getElementById("loadingProgress");
const loadingScreen = document.getElementById("loadingScreen");
const landingPage = document.getElementById("landingPage");

const loader = setInterval(() => {
    progress += 4;
    if (loadingProgress) loadingProgress.style.width = progress + "%";

    if (progress >= 100) {
        clearInterval(loader);
        setTimeout(() => {
            loadingScreen.classList.add("hidden");
            landingPage.classList.remove("hidden");
        }, 350);
    }
}, 65);

function enterDashboard() {
    document.getElementById("landingPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    updateClock();
}

function updateClock() {
    const clock = document.getElementById("clock");
    if (!clock) return;

    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();

function simulateAttack() {
    const eventList = document.getElementById("eventList");
    const cyberCount = document.getElementById("cyberCount");
    const incidentTime = document.getElementById("incidentTime");

    if (!eventList || !cyberCount) return;

    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    const event = document.createElement("div");
    event.className = "event";
    event.innerHTML = `
        <div class="event-time">${h}:${m}</div>
        <div class="event-type danger">CYBER</div>
        <div>UNAUTHORIZED NETWORK</div>
        <div class="event-status danger">ALERT</div>
    `;

    eventList.prepend(event);

    let count = parseInt(cyberCount.textContent, 10) || 0;
    cyberCount.textContent = String(count + 1).padStart(2, "0");

    if (incidentTime) incidentTime.textContent = `${h}:${m}:${s}`;

    const panel = document.querySelector(".cyber-panel");
    if (panel) {
        panel.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-4px)" },
                { transform: "translateX(4px)" },
                { transform: "translateX(0)" }
            ],
            { duration: 180 }
        );
    }
}

document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", function () {
        document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});

document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", function () {
        document.querySelectorAll(".menu-item").forEach(menu => menu.classList.remove("selected"));
        this.classList.add("selected");
    });
});
