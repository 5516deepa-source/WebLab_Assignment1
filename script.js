
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "Light Mode";
    } else {
        button.textContent = "Dark Mode";
    }
}

document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const today = document.getElementById("today");

    if (today) {
        today.textContent = new Date().toLocaleDateString("en-IN");
    }

});
$(document).ready(function () {

    $("#toggleInfo").click(function () {

        $("#moreInfo").slideToggle();

        if ($(this).text() === "Show More") {
            $(this).text("Show Less");
        } else {
            $(this).text("Show More");
        }

    });

});