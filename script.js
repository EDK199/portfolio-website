// FEATURE 1: Menu toggle (for phones)
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// FEATURE 2: Dark mode that is saved in the browser
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// FEATURE 3: Form validation (only runs on the contact page)
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message");

    if (name === "") {
      message.textContent = "Please enter your name.";
    } else if (!email.includes("@")) {
      message.textContent = "Please enter a valid email.";
    } else {
      message.textContent = "Thanks, " + name + "! Your message is ready.";
    }
  });
}