
// =====================================
// ONBOARDPRO - MAIN JAVASCRIPT
// =====================================

// Sample client data for demonstration
let clients = JSON.parse(localStorage.getItem("onboardProClients")) || [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@example.com",
        kycStatus: "Verified",
        onboardingStatus: "Completed"
    },
    {
        id: 2,
        name: "Priya Reddy",
        email: "priya@example.com",
        kycStatus: "Pending",
        onboardingStatus: "In Progress"
    },
    {
        id: 3,
        name: "Arjun Kumar",
        email: "arjun@example.com",
        kycStatus: "Under Review",
        onboardingStatus: "In Progress"
    },
    {
        id: 4,
        name: "Sneha Patel",
        email: "sneha@example.com",
        kycStatus: "Verified",
        onboardingStatus: "Completed"
    },
    {
        id: 5,
        name: "Vikram Rao",
        email: "vikram@example.com",
        kycStatus: "Incomplete",
        onboardingStatus: "In Progress"
    },
    {
        id: 6,
        name: "Ananya Das",
        email: "ananya@example.com",
        kycStatus: "Verified",
        onboardingStatus: "Completed"
    }
];

let onboardingChart = null;


// =====================================
// SAVE CLIENT DATA
// =====================================

function saveClients() {
    localStorage.setItem(
        "onboardProClients",
        JSON.stringify(clients)
    );
}


// =====================================
// PAGE NAVIGATION
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
        document.getElementById("pageTitle").textContent =
            selectedLink.textContent.trim();
    }

    document.getElementById("sidebar").classList.remove("open");
}

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


// =====================================
// MOBILE SIDEBAR
// =====================================

document.getElementById("menuToggle").addEventListener("click", () => {

    document.getElementById("sidebar").classList.toggle("open");

});


// =====================================
// CURRENT DATE
// =====================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// =====================================
// DASHBOARD STATISTICS
// =====================================

function updateDashboard() {

    const total = clients.length;

    const pending = clients.filter(client =>
        client.kycStatus === "Pending" ||
        client.kycStatus === "Incomplete"
    ).length;

    const verified = clients.filter(client =>
        client.kycStatus === "Verified"
    ).length;

    const completed = clients.filter(client =>
        client.onboardingStatus === "Completed"
    ).length;

    const completion = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalClients").textContent = total;

    document.getElementById("pendingKyc").textContent = pending;

    document.getElementById("verifiedClients").textContent = verified;

    document.getElementById("completionRate").textContent =
        completion + "%";

    document.getElementById("progressBar").style.width =
        completion + "%";

    updateRecentClients();

    updateChart();
}


// =====================================
// RECENT CLIENTS
// =====================================

function updateRecentClients() {

    const container = document.getElementById("recentClients");

    container.innerHTML = "";

    const recent = [...clients].slice(-6).reverse();

    if (recent.length === 0) {
        container.innerHTML = "<p>No clients registered yet.</p>";
        return;
    }

    recent.forEach(client => {

        const item = document.createElement("div");

        item.className = "recent-item";

        const avatar = document.createElement("div");
        avatar.className = "client-avatar";
        avatar.textContent = client.name.charAt(0).toUpperCase();

        const info = document.createElement("div");
        info.className = "client-info";

        const name = document.createElement("strong");
        name.textContent = client.name;

        const email = document.createElement("small");
        email.textContent = client.email;

        info.append(name, email);

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = client.kycStatus;

        item.append(avatar, info, status);

        container.appendChild(item);

    });

}


// =====================================
// ONBOARDING ANALYTICS CHART
// =====================================

function updateChart() {

    const canvas = document.getElementById("onboardingChart");

    if (!canvas || typeof Chart === "undefined") return;

    const statuses = [
        "New",
        "In Progress",
        "Completed",
        "On Hold"
    ];

    const counts = statuses.map(status =>
        clients.filter(client =>
            client.onboardingStatus === status
        ).length
    );

    if (onboardingChart) {
        onboardingChart.destroy();
    }

    onboardingChart = new Chart(canvas, {

        type: "bar",

        data: {
            labels: statuses,

            datasets: [{
                label: "Number of Clients",
                data: counts,

                backgroundColor: [
                    "#55C5DF",
                    "#F0A04B",
                    "#20B889",
                    "#58677F"
                ],

                borderRadius: 12,
                borderSkipped: false
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {

                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    },
                    grid: {
                        color: "#E9EEF3"
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }

            }

        }

    });

}


// =====================================
// DARK MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("onboardProTheme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    themeToggle.textContent = darkMode ? "☀️" : "🌙";

    localStorage.setItem(
        "onboardProTheme",
        darkMode ? "dark" : "light"
    );

});


// =====================================
// INITIALIZE APPLICATION
// =====================================

saveClients();
updateDashboard();

showPage("dashboard");
