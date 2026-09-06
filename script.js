// ================= THEME TOGGLE =================

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    toggle.textContent = "☀️";
  } else {
    toggle.textContent = "🌙";
  }

});


// ================= MOBILE MENU =================

function toggleMenu() {

  const menu = document.getElementById("menu");

  menu.classList.toggle("show");

}


// Close mobile menu after clicking a link

document.querySelectorAll("#menu a").forEach(link => {

  link.addEventListener("click", () => {

    document.getElementById("menu").classList.remove("show");

  });

});
