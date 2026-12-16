
// 1. Automatically update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

        bookingForm.classList.add("was-validated");

    } else {

        // Show success message
        document.getElementById("successMessage")
            .classList.remove("d-none");

        // Show Bootstrap toast
        const toastElement = document.getElementById("bookingToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

        // Reset form
        bookingForm.reset();

        bookingForm.classList.remove("was-validated");

    }

});


// 3. Set minimum check-in date to today
const checkIn = document.getElementById("checkIn");

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

checkIn.min = localToday;


// 4. Close mobile menu after clicking a navigation link
const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            menu.hide();

        }

    });

});