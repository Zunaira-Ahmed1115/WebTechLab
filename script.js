// Apply the selected color theme on every page.
document.addEventListener("DOMContentLoaded", function () {
    var savedTheme = localStorage.getItem("zWebsiteTheme");

    if (savedTheme === "green" || savedTheme === "blue" || savedTheme === "purple") {
        document.body.className = savedTheme;
    }

    var themeButtons = document.querySelectorAll("[data-theme]");

    themeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var theme = button.getAttribute("data-theme");
            document.body.className = theme;
            localStorage.setItem("zWebsiteTheme", theme);
        });
    });

    // Check that both registration password fields match.
    var registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", function (event) {
            var password = document.getElementById("password").value;
            var confirmPassword = document.getElementById("confirm").value;

            if (password !== confirmPassword) {
                event.preventDefault();
                alert("Passwords do not match. Please try again.");
            }
        });
    }
});
