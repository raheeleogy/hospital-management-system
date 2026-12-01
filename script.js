document.addEventListener("DOMContentLoaded", function () {

    // 1. Contact Form on Homepage (index.html)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent page refresh

            const name = document.getElementById("contactName").value.trim();
            const status = document.getElementById("contactStatus");

            status.textContent = "Thank you, " + name + "! Your message has been received.";
            status.className = "status-message success-text";

            contactForm.reset();
        });
    }

    // 2. User Login Form (login.html)
    const userLoginForm = document.getElementById("userLoginForm");
    if (userLoginForm) {
        userLoginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();
            const message = document.getElementById("loginMessage");

            // Check demo user credentials
            if (username === "user" && password === "12345") {
                message.textContent = "Login Successful";
                message.className = "status-message success-text";

                // Redirect to user dashboard after 1 second
                setTimeout(function () {
                    window.location.href = "user-dashboard.html";
                }, 1000);
            } else {
                message.textContent = "Invalid Username or Password";
                message.className = "status-message error-text";
            }
        });
    }

    // 3. Admin Login Form (admin-login.html)
    const adminLoginForm = document.getElementById("adminLoginForm");
    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const adminUsername = document.getElementById("adminUsername").value.trim();
            const adminPassword = document.getElementById("adminPassword").value.trim();
            const message = document.getElementById("adminLoginMessage");

            // Check demo admin credentials
            if (adminUsername === "admin" && adminPassword === "admin123") {
                message.textContent = "Login Successful";
                message.className = "status-message success-text";

                // Redirect to admin dashboard after 1 second
                setTimeout(function () {
                    window.location.href = "admin-dashboard.html";
                }, 1000);
            } else {
                message.textContent = "Invalid Username or Password";
                message.className = "status-message error-text";
            }
        });
    }

    // 4. Appointment Form on User Dashboard (user-dashboard.html)
    const appointmentForm = document.getElementById("appointmentForm");
    if (appointmentForm) {
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const patientName = document.getElementById("patientName").value.trim();
            const doctorName = document.getElementById("doctorName").value;
            const date = document.getElementById("appointmentDate").value;
            const message = document.getElementById("appointmentMessage");

            message.textContent =
                "Appointment booked successfully for " +
                patientName +
                " with " +
                doctorName +
                " on " +
                date +
                ".";
            message.className = "status-message success-text";

            appointmentForm.reset();
        });
    }

    // 5. Logout Buttons on User and Admin Dashboards
    const userLogoutBtn = document.getElementById("userLogoutBtn");
    if (userLogoutBtn) {
        userLogoutBtn.addEventListener("click", function () {
            window.location.href = "login.html";
        });
    }

    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", function () {
            window.location.href = "admin-login.html";
        });
    }
});
