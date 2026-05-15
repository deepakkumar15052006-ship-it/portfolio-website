// Page load check
console.log("Portfolio Loaded");

// Simple alert
alert("Welcome to my Portfolio");
const user = {
    name: "Your Name",
    role: "Web Developer",
    email: "your@email.com"
};

document.getElementById("name").innerText = user.name;
document.getElementById("role").innerText = user.role;

// Smooth scroll example
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});