
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

if (form && successMessage) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        successMessage.textContent =
            "Registration successful! Thank you for registering.";

        form.reset();
    });
}


const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm && contactSuccess) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        contactSuccess.textContent =
            "Thank you for contacting us! Your message has been received.";

        contactForm.reset();
    });
}

// CampusFest Schedule

const scheduleContent = document.getElementById("scheduleContent");
const dayButtons = document.querySelectorAll(".day-btn");

if (scheduleContent && dayButtons.length > 0) {

    // Activities for all three days
    const schedules = {

        day1: [
            ["4:00 - 4:30 PM", "Guest Registration", "Main Entrance"],
            ["4:30 - 5:00 PM", "Welcome & Opening Ceremony", "College Auditorium"],
            ["5:00 - 5:30 PM", "Solo Dance Performances", "Main Stage"],
            ["5:30 - 6:00 PM", "Group Dance Performances", "Main Stage"],
            ["6:00 - 6:30 PM", "Guest Singer - Riya Sharma", "Main Stage"],
            ["6:30 - 7:00 PM", "Live Band - The Echo Beats", "Main Stage"],
            ["7:00 - 7:30 PM", "Fashion Show", "Main Stage"],
            ["7:30 - 8:00 PM", "DJ & Closing Celebration", "Main Stage"]
        ],

        day2: [
            ["9:00 - 9:30 AM", "Participant Registration", "Computer Lab"],
            ["9:30 - 10:00 AM", "Welcome & Event Briefing", "Seminar Hall"],
            ["10:00 - 11:00 AM", "CodeSprint - Round 1", "Computer Lab"],
            ["11:00 - 11:15 AM", "Refreshment Break", "Cafeteria"],
            ["11:15 AM - 12:30 PM", "CodeSprint - Round 2", "Computer Lab"],
            ["12:30 - 1:00 PM", "AI & Innovation Expo", "Exhibition Hall"],
            ["1:00 - 2:00 PM", "Lunch Break", "Cafeteria"],
            ["2:00 - 3:00 PM", "Mini Hackathon", "Innovation Lab"],
            ["3:00 - 3:30 PM", "Student Project Showcase", "Exhibition Hall"],
            ["3:30 - 4:00 PM", "Results & Prize Distribution", "Seminar Hall"]
        ],

        day3: [
            ["1:00 - 1:30 PM", "Participant Registration", "Art Gallery"],
            ["1:30 - 2:00 PM", "Welcome & Introduction", "Art Gallery"],
            ["2:00 - 3:00 PM", "Live Painting Competition", "Art Gallery"],
            ["3:00 - 4:00 PM", "Sketching Competition", "Art Gallery"],
            ["4:00 - 4:30 PM", "Art & Craft Exhibition", "Exhibition Area"],
            ["4:30 - 5:00 PM", "Audience Choice Voting", "Art Gallery"],
            ["5:00 - 5:30 PM", "Artwork Judging", "Art Gallery"],
            ["5:30 - 6:00 PM", "Winners Announcement & Closing", "Main Stage"]
        ]

    };

    // Function to display the schedule
    function showSchedule(day) {

        const activities = schedules[day];

        let tableHTML = `
            <table class="schedule-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Activity</th>
                        <th>Venue</th>
                    </tr>
                </thead>
                <tbody>
        `;

        activities.forEach(function(activity) {

            tableHTML += `
                <tr>
                    <td>${activity[0]}</td>
                    <td>${activity[1]}</td>
                    <td>${activity[2]}</td>
                </tr>
            `;

        });

        tableHTML += `
                </tbody>
            </table>
        `;

        scheduleContent.innerHTML = tableHTML;
    }

    // Add click events to day buttons
    dayButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedDay = button.getAttribute("data-day");

            showSchedule(selectedDay);

            dayButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

        });

    });

    // Display Day 1 by default
    showSchedule("day1");

}

// CampusFest Countdown

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

if (daysElement && hoursElement && minutesElement && secondsElement) {

    // Festival starting date: 15 January 2027, 4 PM
    const festivalDate = new Date("January 15, 2027 16:00:00").getTime();

    function updateCountdown() {

        const currentDate = new Date().getTime();

        const difference = festivalDate - currentDate;

        if (difference <= 0) {
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) / (1000 * 60)
        );

        const seconds = Math.floor(
            (difference % (1000 * 60)) / 1000
        );

        daysElement.textContent = days;
        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

}


// Gallery Lightbox

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

if (galleryImages.length > 0 && lightbox && lightboxImage && closeLightbox) {

    // Open the clicked image
    galleryImages.forEach(function(image) {
        image.addEventListener("click", function() {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightbox.style.display = "flex";
        });
    });

    // Close using the close button
    closeLightbox.addEventListener("click", function() {
        lightbox.style.display = "none";
    });

    // Close by clicking the dark background
    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    // Close by pressing Escape
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    });
}
