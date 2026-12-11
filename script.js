
// ========================================
// AZI'S PIERCINGS - WEBSITE JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuButton.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", isOpen);

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuButton.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. AUTOMATIC FOOTER YEAR

const yearElement = document.querySelector(".year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 3. SET MINIMUM BOOKING DATE

const dateInput = document.querySelector("#appointmentDate");

if (dateInput) {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    );

    dateInput.min = localDate.toISOString().split("T")[0];

}


// 4. WHATSAPP BOOKING FORM

const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!bookingForm.reportValidity()) {
            return;
        }

        const data = new FormData(bookingForm);

        const name = data.get("name").trim();
        const phone = data.get("phone").trim();
        const service = data.get("service");
        const date = data.get("date");
        const time = data.get("time");
        const notes = data.get("notes").trim();

        const formattedDate = new Date(date + "T12:00:00")
            .toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        const message =
            `AZI'S PIERCINGS

APPOINTMENT REQUEST

Hello Azi!

I would like to request a piercing appointment.

CLIENT DETAILS

Name: ${name}
WhatsApp: ${phone}

APPOINTMENT DETAILS

Piercing: ${service}
Preferred date: ${formattedDate}
Preferred time: ${time}

ADDITIONAL NOTES

${notes || "No additional notes."}

Kindly confirm your availability and let me know the next steps.

Thank you!`;

        const whatsappURL =
            "https://wa.me/26876653828?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

}
