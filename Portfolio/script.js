// Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

// "Say Hi" Button
const hiBtn = document.getElementById("hi-btn");
const hiMessage = document.getElementById("hi-message");

hiBtn.addEventListener("click", function () {
    hiMessage.classList.toggle("hidden");

    if (hiMessage.classList.contains("hidden")) {
        hiBtn.textContent = "Say Hi";
    } else {
        hiBtn.textContent = "Hide";
    }
});
