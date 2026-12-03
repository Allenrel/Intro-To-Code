
// LIGHT AND DARK MODE

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
  themeToggle.textContent =
    document.body.classList.contains("dark")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  try {
    localStorage.setItem(
      "shane-theme",
      document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );
  } catch (error) {}

  updateThemeButton();
});

// LOAD SAVED THEME

try {
  if (localStorage.getItem("shane-theme") === "dark") {
    document.body.classList.add("dark");
  }
} catch (error) {}

updateThemeButton();


// SCROLL REVEAL
// SHOW WHEN VISIBLE
// HIDE WHEN OUT OF VIEW

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  document.body.classList.add("js-ready");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        } else {
          entry.target.classList.remove("visible");
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -25px 0px"
    }
  );

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
}
