
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        const page = link.getAttribute("data-page");

        pages.forEach(p => p.style.display = "none");
        document.getElementById(page).style.display = "block";

        navLinks.forEach(n => n.classList.remove("active"));
        link.classList.add("active");
    });
});


const brightness = document.getElementById("brightness");
const brightnessValue = document.getElementById("brightnessValue");

brightness.addEventListener("input", () => {
    brightnessValue.textContent = brightness.value + "%";
});


document.getElementById("lightControlForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById("lightId").value;
    const level = brightness.value;
    const status = document.getElementById("status").value;
    const msgBox = document.getElementById("message");

    msgBox.style.display = "block";
    msgBox.textContent = `Command sent: Light ${id} -> Brightness ${level}%, Status: ${status}`;
});


document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const message = document.getElementById("contactMessage");
    message.style.display = "block";
    message.textContent = "Your message has been sent successfully! ✔";
});


const ctx = document.getElementById("energyChart");

new Chart(ctx, {
    type: "line",
    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
            label: "Energy Usage (kW)",
            data: [12, 14, 11, 15, 17, 16, 13],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true }
        }
    }
});
