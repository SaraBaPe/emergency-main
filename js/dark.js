const html = document.querySelector("html");
const btn_dark = document.querySelector("#toggle");

if (localStorage.getItem("darkmode") === "true") {
  html.classList.toggle("dark");
  btn_dark.textContent = "Light";
}

function toggleTheme() {
  console.log("toggleTheme");
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    btn_dark.textContent = "Light";
    localStorage.setItem("darkmode", true);
  } else {
    btn_dark.textContent = "Dark";
    localStorage.setItem("darkmode", false);
  }
}

btn_dark.addEventListener("click", toggleTheme);
