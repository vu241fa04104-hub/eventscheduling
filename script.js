let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
const events = [
    {
        date: "2026-03-05",
        customer: "Ravi Kumar",
        type: "birthday",
        title: "Ravi Birthday Celebration",
        address: "Guntur, Andhra Pradesh",
        days: 1,
        payment: "Prepaid ₹30,000",
        desc: "Theme based birthday party with DJ & decorations"
    },
    {
        date: "2026-03-10",
        customer: "Suresh & Geethika",
        type: "marriage",
        title: "Wedding Ceremony",
        address: "Hyderabad, Telangana",
        days: 2,
        payment: "Postpaid ₹5,50,000",
        desc: "Traditional wedding with full event management"
    },
    {
        date: "2026-03-12",
        customer: "Suresh & geethika",
        type: "reception",
        title: "Wedding Reception",
        address: "Hyderabad, Telangana",
        days: 1,
        payment: "Prepaid ₹2,00,000",
        desc: "Grand reception with live orchestra"
    },
    {
        date: "2026-03-20",
        customer: "SRM College",
        type: "fest",
        title: "Annual Tech Fest – Day 1",
        address: "Vijayawada, Andhra Pradesh",
        days: 3,
        payment: "Postpaid ₹4,00,000",
        desc: "Inauguration, workshops & competitions"
    }
];

function login() {
    const role = document.getElementById("role").value;
    window.location.href = role === "admin" ? "admin.html" : "worker.html";
}

function logout() {
    window.location.href = "index.html";
}

function renderCalendar() {
    const cal = document.getElementById("calendar");
    const details = document.getElementById("eventDetails");
    cal.innerHTML = "";

    for (let d = 1; d <= 31; d++) {
        const dateStr = `2026-03-${String(d).padStart(2, "0")}`;
        const day = document.createElement("div");
        day.className = "day";
        day.innerText = d;

        const ev = events.find(e => e.date === dateStr);
        if (ev) day.classList.add("event");

        day.onclick = () => {
            details.innerHTML = ev ? `
                <div class="event-box ${ev.type}">
                    <h2>${ev.title}</h2>
                    👤 Customer: ${ev.customer}<br>
                    🎉 Type: ${ev.type.toUpperCase()}<br>
                    📍 Address: ${ev.address}<br>
                    🕒 Duration: ${ev.days} day(s)<br>
                    💰 Payment: ${ev.payment}<br>
                    📝 ${ev.desc}
                </div>` : "<p>No event scheduled</p>";
        };

        cal.appendChild(day);
    }
}
function addEvent() {
    events.push({
        date: eventDate.value,
        customer: customer.value,
        type: type.value,
        title: `${customer.value} ${type.value}`,
        address: address.value,
        days: days.value,
        payment: payment.value,
        desc: desc.value
    });
    renderCalendar();
}
function startScanner() {
    const qr = new Html5Qrcode("reader");

    qr.start(
        { facingMode: "environment" },
        {
            fps: 10,
            qrbox: 250
        },
        (decodedText) => {
            document.getElementById("scanResult").innerText =
                "Scanned: " + decodedText;
            qr.stop();
        },
        (error) => {
            // ignore scan errors
        }
    );
}

// auto start if scanner exists
window.addEventListener("load", () => {
    if (document.getElementById("reader")) {
        startScanner();
    }
});s